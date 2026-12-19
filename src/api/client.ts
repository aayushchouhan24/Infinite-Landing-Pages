/**
 * API Client — Frontend API utilities
 *
 * Handles communication with the backend for:
 * - World persistence
 * - AI enhancements
 * - Asset management
 */

const API_BASE = 'http://localhost:3001/api';

interface WorldRecord {
  seed: string;
  archetypeId: string;
  dna: object;
  aiEnhancements?: AIEnhancements;
  createdAt: string;
  viewCount: number;
  featured: boolean;
}

interface AIEnhancements {
  headline: string;
  tagline: string;
  cta: string;
  colorAdjustments: {
    warmer: boolean;
    saturation: number;
  };
  atmosphereNotes: string;
  signatureMoment: string;
}

interface GeneratedContent {
  headline: string;
  subheadline: string;
  cta: string;
  features: Array<{
    title: string;
    description: string;
  }>;
}

export async function fetchWorlds(page = 1, limit = 20, featured = false) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    ...(featured && { featured: 'true' }),
  });

  const response = await fetch(`${API_BASE}/worlds?${params}`);
  if (!response.ok) throw new Error('Failed to fetch worlds');
  return response.json() as Promise<{
    worlds: WorldRecord[];
    total: number;
    page: number;
    limit: number;
  }>;
}

export async function fetchWorld(seed: string) {
  const response = await fetch(`${API_BASE}/worlds/${encodeURIComponent(seed)}`);
  if (!response.ok) {
    if (response.status === 404) return null;
    throw new Error('Failed to fetch world');
  }
  return response.json() as Promise<WorldRecord>;
}

export async function saveWorld(seed: string, archetypeId: string, dna: object) {
  const response = await fetch(`${API_BASE}/worlds`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ seed, archetypeId, dna }),
  });
  if (!response.ok) throw new Error('Failed to save world');
  return response.json() as Promise<WorldRecord>;
}

export async function enhanceWorldWithAI(
  archetypeId: string,
  dna: object,
  context?: string
): Promise<AIEnhancements> {
  const response = await fetch(`${API_BASE}/ai/enhance-world`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ archetypeId, dna, context }),
  });
  if (!response.ok) throw new Error('Failed to enhance world with AI');
  const data = await response.json();
  return data.enhancements as AIEnhancements;
}

export async function generateContent(
  worldType: string,
  industry?: string,
  tone?: string
): Promise<GeneratedContent> {
  const response = await fetch(`${API_BASE}/ai/generate-content`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ worldType, industry, tone }),
  });
  if (!response.ok) throw new Error('Failed to generate content');
  const data = await response.json();
  return data.content as GeneratedContent;
}

export async function getUploadUrl(filename: string, contentType: string) {
  const params = new URLSearchParams({ filename, contentType });
  const response = await fetch(`${API_BASE}/upload-url?${params}`);
  if (!response.ok) throw new Error('Failed to get upload URL');
  return response.json() as Promise<{ uploadUrl: string; key: string }>;
}

export async function getAssetUrl(key: string) {
  const response = await fetch(`${API_BASE}/asset/${encodeURIComponent(key)}`);
  if (!response.ok) throw new Error('Failed to get asset URL');
  return response.json() as Promise<{ url: string }>;
}

export async function fetchRandomWorld() {
  const response = await fetch(`${API_BASE}/random-world`);
  if (!response.ok) throw new Error('Failed to fetch random world');
  return response.json() as Promise<WorldRecord>;
}

export async function fetchFeaturedWorlds() {
  const response = await fetch(`${API_BASE}/featured-worlds`);
  if (!response.ok) throw new Error('Failed to fetch featured worlds');
  return response.json() as Promise<WorldRecord[]>;
}

export type { WorldRecord, AIEnhancements, GeneratedContent };
