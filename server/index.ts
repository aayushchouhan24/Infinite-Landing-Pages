/**
 * Backend API Server
 *
 * Provides:
 * - World generation with AI enhancement (Bedrock)
 * - World persistence (MongoDB)
 * - Asset storage (S3)
 */

import express from 'express';
import cors from 'cors';
import { MongoClient, type Db, type Collection } from 'mongodb';
import { BedrockRuntimeClient, InvokeModelCommand } from '@aws-sdk/client-bedrock-runtime';
import { S3Client, PutObjectCommand, GetObjectCommand } from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const mongoClient = new MongoClient(process.env.MONGODB_URI!);
const bedrockClient = new BedrockRuntimeClient({
  region: process.env.APP_AWS_REGION!,
  credentials: {
    accessKeyId: process.env.APP_AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.APP_AWS_SECRET_ACCESS_KEY!,
  },
});
const s3Client = new S3Client({
  region: process.env.APP_AWS_REGION!,
  credentials: {
    accessKeyId: process.env.APP_AWS_ACCESS_KEY_ID!,
    secretAccessKey: process.env.APP_AWS_SECRET_ACCESS_KEY!,
  },
});

let db: Db;
let worldsCollection: Collection;

async function connectDB() {
  await mongoClient.connect();
  db = mongoClient.db('infinite-worlds');
  worldsCollection = db.collection('worlds');
  console.log('Connected to MongoDB');
}

interface WorldRecord {
  seed: string;
  archetypeId: string;
  dna: object;
  aiEnhancements?: object;
  createdAt: Date;
  viewCount: number;
  featured: boolean;
}

app.get('/api/worlds', async (req, res) => {
  try {
    const { page = 1, limit = 20, featured } = req.query;
    const skip = (Number(page) - 1) * Number(limit);

    const filter = featured === 'true' ? { featured: true } : {};
    const worlds = await worldsCollection
      .find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(Number(limit))
      .toArray();

    const total = await worldsCollection.countDocuments(filter);

    res.json({ worlds, total, page: Number(page), limit: Number(limit) });
  } catch (error) {
    console.error('Error fetching worlds:', error);
    res.status(500).json({ error: 'Failed to fetch worlds' });
  }
});

app.get('/api/worlds/:seed', async (req, res) => {
  try {
    const { seed } = req.params;
    const world = await worldsCollection.findOne({ seed });

    if (!world) {
      return res.status(404).json({ error: 'World not found' });
    }

    await worldsCollection.updateOne({ seed }, { $inc: { viewCount: 1 } });

    res.json(world);
  } catch (error) {
    console.error('Error fetching world:', error);
    res.status(500).json({ error: 'Failed to fetch world' });
  }
});

app.post('/api/worlds', async (req, res) => {
  try {
    const { seed, archetypeId, dna } = req.body;

    const existing = await worldsCollection.findOne({ seed });
    if (existing) {
      return res.json(existing);
    }

    const world: WorldRecord = {
      seed,
      archetypeId,
      dna,
      createdAt: new Date(),
      viewCount: 0,
      featured: false,
    };

    await worldsCollection.insertOne(world);
    res.json(world);
  } catch (error) {
    console.error('Error saving world:', error);
    res.status(500).json({ error: 'Failed to save world' });
  }
});

app.post('/api/ai/enhance-world', async (req, res) => {
  try {
    const { archetypeId, dna, context } = req.body;

    const prompt = `You are an expert in creating immersive digital experiences and award-winning web design.

Given this world archetype and DNA, suggest creative enhancements that would make this experience unforgettable:

Archetype: ${archetypeId}
Current DNA: ${JSON.stringify(dna, null, 2)}
Context: ${context || 'A landing page that should feel like entering a new world'}

Respond with a JSON object containing:
1. "headline" - A captivating, poetic headline (max 5 words)
2. "tagline" - An evocative subtitle (max 15 words)
3. "cta" - A compelling call-to-action (max 3 words)
4. "colorAdjustments" - Suggested color tweaks as { "warmer": boolean, "saturation": number (-0.2 to 0.2) }
5. "atmosphereNotes" - Brief creative direction for the atmosphere
6. "signatureMoment" - One unique interactive moment to add

Only respond with valid JSON, no explanations.`;

    const command = new InvokeModelCommand({
      modelId: process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const aiContent = responseBody.content[0].text;

    let enhancements;
    try {
      enhancements = JSON.parse(aiContent);
    } catch {
      const jsonMatch = aiContent.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        enhancements = JSON.parse(jsonMatch[0]);
      } else {
        throw new Error('Could not parse AI response as JSON');
      }
    }

    res.json({ enhancements });
  } catch (error) {
    console.error('Error enhancing world with AI:', error);
    res.status(500).json({ error: 'Failed to enhance world with AI' });
  }
});

app.post('/api/ai/generate-content', async (req, res) => {
  try {
    const { worldType, industry, tone } = req.body;

    const prompt = `Generate landing page content for an immersive ${worldType} experience.
Industry: ${industry || 'Technology'}
Tone: ${tone || 'Innovative and inspiring'}

Create content that feels native to the visual world, not like standard marketing copy.

Respond with JSON:
{
  "headline": "5 words max, poetic and evocative",
  "subheadline": "15 words max, builds intrigue",
  "cta": "3 words max, compelling action",
  "features": [
    {"title": "2-3 words", "description": "One sentence"},
    {"title": "2-3 words", "description": "One sentence"},
    {"title": "2-3 words", "description": "One sentence"}
  ]
}

Only respond with valid JSON.`;

    const command = new InvokeModelCommand({
      modelId: process.env.BEDROCK_MODEL_ID || 'anthropic.claude-3-sonnet-20240229-v1:0',
      contentType: 'application/json',
      accept: 'application/json',
      body: JSON.stringify({
        anthropic_version: 'bedrock-2023-05-31',
        max_tokens: 1024,
        messages: [
          {
            role: 'user',
            content: prompt,
          },
        ],
      }),
    });

    const response = await bedrockClient.send(command);
    const responseBody = JSON.parse(new TextDecoder().decode(response.body));
    const content = JSON.parse(responseBody.content[0].text);

    res.json({ content });
  } catch (error) {
    console.error('Error generating content:', error);
    res.status(500).json({ error: 'Failed to generate content' });
  }
});

app.get('/api/upload-url', async (req, res) => {
  try {
    const { filename, contentType } = req.query;
    const key = `worlds/${Date.now()}-${filename}`;

    const command = new PutObjectCommand({
      Bucket: process.env.APP_AWS_S3_BUCKET!,
      Key: key,
      ContentType: contentType as string,
    });

    const uploadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    res.json({ uploadUrl, key });
  } catch (error) {
    console.error('Error generating upload URL:', error);
    res.status(500).json({ error: 'Failed to generate upload URL' });
  }
});

app.get('/api/asset/:key', async (req, res) => {
  try {
    const { key } = req.params;

    const command = new GetObjectCommand({
      Bucket: process.env.APP_AWS_S3_BUCKET!,
      Key: key,
    });

    const downloadUrl = await getSignedUrl(s3Client, command, { expiresIn: 3600 });

    res.json({ url: downloadUrl });
  } catch (error) {
    console.error('Error generating asset URL:', error);
    res.status(500).json({ error: 'Failed to generate asset URL' });
  }
});

app.get('/api/random-world', async (req, res) => {
  try {
    const worlds = await worldsCollection.aggregate([{ $sample: { size: 1 } }]).toArray();

    if (worlds.length === 0) {
      return res.status(404).json({ error: 'No worlds found' });
    }

    res.json(worlds[0]);
  } catch (error) {
    console.error('Error fetching random world:', error);
    res.status(500).json({ error: 'Failed to fetch random world' });
  }
});

app.get('/api/featured-worlds', async (req, res) => {
  try {
    const worlds = await worldsCollection
      .find({ featured: true })
      .sort({ viewCount: -1 })
      .limit(10)
      .toArray();

    res.json(worlds);
  } catch (error) {
    console.error('Error fetching featured worlds:', error);
    res.status(500).json({ error: 'Failed to fetch featured worlds' });
  }
});

const PORT = process.env.PORT || 3001;

connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Failed to connect to database:', error);
    process.exit(1);
  });
