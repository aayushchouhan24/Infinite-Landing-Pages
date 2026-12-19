/**
 * Brand Generator
 *
 * Creates believable companies with real personalities.
 * No placeholder text. No generic missions.
 */

import type { SeedState, Brand, Industry, BrandPersonality, BrandVoice, Product } from '../types';
import { combineSeed, createSeedState } from '../seed';

const INDUSTRY_DATA: Record<Industry, {
  namePatterns: string[];
  productCategories: string[];
  audiences: string[];
  values: string[];
}> = {
  technology: {
    namePatterns: ['Quantum {word}', '{word} Labs', '{word}io', 'Neo{word}', '{word} Systems', '{word} AI', 'Meta{word}'],
    productCategories: ['Platform', 'API', 'SDK', 'Cloud Service', 'Developer Tools', 'Infrastructure'],
    audiences: ['Developers', 'CTOs', 'Tech Companies', 'Startups', 'Enterprise'],
    values: ['Innovation', 'Scalability', 'Reliability', 'Open Source', 'Developer Experience'],
  },
  finance: {
    namePatterns: ['{word} Capital', '{word} Finance', '{word} Wealth', '{word} Advisors', 'Apex {word}', '{word} Partners'],
    productCategories: ['Investment Platform', 'Banking', 'Crypto', 'Insurance', 'Lending'],
    audiences: ['Investors', 'High Net Worth Individuals', 'Businesses', 'Retail Customers'],
    values: ['Trust', 'Security', 'Growth', 'Transparency', 'Expertise'],
  },
  healthcare: {
    namePatterns: ['{word} Health', 'Vita{word}', '{word} Care', 'Medi{word}', '{word} Therapeutics', 'Bio{word}'],
    productCategories: ['Diagnostics', 'Telemedicine', 'Wellness', 'Medical Devices', 'Pharmaceuticals'],
    audiences: ['Patients', 'Healthcare Providers', 'Hospitals', 'Researchers'],
    values: ['Care', 'Innovation', 'Accessibility', 'Research', 'Patient-First'],
  },
  ecommerce: {
    namePatterns: ['{word} Market', '{word} Shop', 'The {word} Store', '{word} Direct', '{word} Goods'],
    productCategories: ['Marketplace', 'DTC Brand', 'Subscription Box', 'Retail Platform'],
    audiences: ['Consumers', 'Merchants', 'Brands', 'Shoppers'],
    values: ['Quality', 'Convenience', 'Selection', 'Value', 'Customer Service'],
  },
  creative: {
    namePatterns: ['{word} Studio', '{word} Creative', '{word} Design', 'Studio {word}', '{word} Agency'],
    productCategories: ['Design Services', 'Branding', 'Production', 'Strategy', 'Digital'],
    audiences: ['Brands', 'Startups', 'Agencies', 'Marketing Teams'],
    values: ['Creativity', 'Craft', 'Impact', 'Collaboration', 'Vision'],
  },
  education: {
    namePatterns: ['{word} Academy', '{word} Learning', 'Learn{word}', '{word} Institute', '{word} Ed'],
    productCategories: ['Online Courses', 'Certifications', 'Bootcamps', 'EdTech Platform', 'Tutoring'],
    audiences: ['Students', 'Professionals', 'Educators', 'Institutions'],
    values: ['Knowledge', 'Growth', 'Accessibility', 'Excellence', 'Empowerment'],
  },
  travel: {
    namePatterns: ['{word} Travel', '{word} Journeys', 'Wander{word}', '{word} Escapes', '{word} Adventures'],
    productCategories: ['Booking Platform', 'Tours', 'Experiences', 'Luxury Travel', 'Adventure Travel'],
    audiences: ['Travelers', 'Adventure Seekers', 'Luxury Travelers', 'Business Travelers'],
    values: ['Discovery', 'Adventure', 'Culture', 'Sustainability', 'Experience'],
  },
  food: {
    namePatterns: ['{word} Kitchen', '{word} Foods', 'Fresh {word}', '{word} Eats', 'The {word} Table'],
    productCategories: ['Restaurant', 'Meal Delivery', 'Grocery', 'Specialty Foods', 'Food Tech'],
    audiences: ['Foodies', 'Health Conscious', 'Busy Professionals', 'Families'],
    values: ['Quality', 'Freshness', 'Sustainability', 'Health', 'Taste'],
  },
  fashion: {
    namePatterns: ['{word}', 'Maison {word}', '{word} Atelier', '{word} Collection', 'House of {word}'],
    productCategories: ['Apparel', 'Accessories', 'Footwear', 'Luxury', 'Sustainable Fashion'],
    audiences: ['Fashion Forward', 'Luxury Consumers', 'Conscious Consumers', 'Trend Seekers'],
    values: ['Style', 'Quality', 'Sustainability', 'Craftsmanship', 'Expression'],
  },
  entertainment: {
    namePatterns: ['{word} Entertainment', '{word} Media', '{word} Studios', '{word} Games', 'Play{word}'],
    productCategories: ['Gaming', 'Streaming', 'Music', 'Film', 'Live Events'],
    audiences: ['Gamers', 'Streamers', 'Music Lovers', 'Content Creators'],
    values: ['Entertainment', 'Creativity', 'Community', 'Innovation', 'Experience'],
  },
  architecture: {
    namePatterns: ['{word} Architects', '{word} Design', 'Studio {word}', '{word} + Partners', '{word} Architecture'],
    productCategories: ['Residential', 'Commercial', 'Urban Planning', 'Interior', 'Sustainable'],
    audiences: ['Developers', 'Homeowners', 'Corporations', 'Cities'],
    values: ['Design', 'Sustainability', 'Innovation', 'Craft', 'Vision'],
  },
  automotive: {
    namePatterns: ['{word} Motors', '{word} Auto', 'Auto{word}', '{word} Mobility', '{word} Drive'],
    productCategories: ['Electric Vehicles', 'Autonomous', 'Mobility Services', 'Auto Tech'],
    audiences: ['Drivers', 'Fleet Operators', 'Tech Enthusiasts', 'Eco Conscious'],
    values: ['Innovation', 'Performance', 'Sustainability', 'Safety', 'Design'],
  },
  energy: {
    namePatterns: ['{word} Energy', 'Solar{word}', '{word} Power', 'Green {word}', '{word} Renewables'],
    productCategories: ['Solar', 'Wind', 'Storage', 'Grid Tech', 'Energy Management'],
    audiences: ['Homeowners', 'Businesses', 'Utilities', 'Governments'],
    values: ['Sustainability', 'Innovation', 'Reliability', 'Affordability', 'Impact'],
  },
  'real-estate': {
    namePatterns: ['{word} Properties', '{word} Realty', '{word} Homes', '{word} Developments', 'The {word} Group'],
    productCategories: ['Residential', 'Commercial', 'PropTech', 'Development', 'Property Management'],
    audiences: ['Buyers', 'Investors', 'Renters', 'Developers'],
    values: ['Trust', 'Quality', 'Community', 'Investment', 'Service'],
  },
  wellness: {
    namePatterns: ['{word} Wellness', 'Pure {word}', '{word} Life', 'Vital {word}', '{word} Balance'],
    productCategories: ['Fitness', 'Mental Health', 'Nutrition', 'Spa', 'Holistic Health'],
    audiences: ['Health Conscious', 'Athletes', 'Stressed Professionals', 'Seekers'],
    values: ['Health', 'Balance', 'Mindfulness', 'Natural', 'Transformation'],
  },
  music: {
    namePatterns: ['{word} Records', '{word} Music', 'Sound {word}', '{word} Audio', '{word} Beats'],
    productCategories: ['Label', 'Streaming', 'Production', 'Distribution', 'Artist Services'],
    audiences: ['Artists', 'Music Lovers', 'Producers', 'Labels'],
    values: ['Creativity', 'Artists', 'Sound', 'Culture', 'Discovery'],
  },
  gaming: {
    namePatterns: ['{word} Games', '{word} Interactive', 'Pixel {word}', '{word} Studios', 'Game{word}'],
    productCategories: ['AAA Games', 'Indie', 'Mobile', 'VR/AR', 'Game Services'],
    audiences: ['Gamers', 'Streamers', 'Esports', 'Casual Players'],
    values: ['Fun', 'Community', 'Innovation', 'Storytelling', 'Competition'],
  },
  sports: {
    namePatterns: ['{word} Sports', 'Team {word}', '{word} Athletics', 'Pro{word}', '{word} Fitness'],
    productCategories: ['Equipment', 'Apparel', 'Tech', 'Training', 'Media'],
    audiences: ['Athletes', 'Teams', 'Fans', 'Coaches'],
    values: ['Performance', 'Victory', 'Team', 'Health', 'Excellence'],
  },
  media: {
    namePatterns: ['{word} Media', '{word} Publishing', 'The {word}', '{word} News', '{word} Digital'],
    productCategories: ['News', 'Magazine', 'Podcast', 'Video', 'Platform'],
    audiences: ['Readers', 'Viewers', 'Advertisers', 'Content Creators'],
    values: ['Truth', 'Quality', 'Impact', 'Voice', 'Engagement'],
  },
  nonprofit: {
    namePatterns: ['{word} Foundation', '{word} Initiative', '{word} for Good', 'Project {word}', 'The {word} Fund'],
    productCategories: ['Charity', 'Advocacy', 'Research', 'Community', 'Environment'],
    audiences: ['Donors', 'Volunteers', 'Beneficiaries', 'Partners'],
    values: ['Impact', 'Community', 'Change', 'Hope', 'Compassion'],
  },
};

const NAME_WORDS = [
  'Nova', 'Apex', 'Flux', 'Orbit', 'Pulse', 'Prism', 'Vertex', 'Helix',
  'Atlas', 'Echo', 'Forge', 'Spark', 'Drift', 'Ember', 'Frost', 'Bloom',
  'Cipher', 'Vector', 'Nimbus', 'Zenith', 'Aura', 'Vibe', 'Sync', 'Flow',
  'Rise', 'Core', 'Wave', 'Peak', 'Hive', 'Nest', 'Loop', 'Grid',
  'Sol', 'Luna', 'Terra', 'Aero', 'Aqua', 'Pyro', 'Cryo', 'Electra',
  'Volt', 'Amp', 'Byte', 'Node', 'Link', 'Port', 'Gate', 'Bridge',
  'Oak', 'Pine', 'Sage', 'Reed', 'Fern', 'Moss', 'Stone', 'River',
  'Arrow', 'Anchor', 'Compass', 'Beacon', 'Haven', 'Harbor', 'Coast', 'Shore',
];

const MISSION_TEMPLATES = [
  'We {verb} {noun} to {outcome}.',
  'Empowering {audience} to {verb} {outcome}.',
  '{verb} the way {audience} {action}.',
  'Building the future of {noun}.',
  'Making {noun} {adjective} for everyone.',
  'Where {noun} meets {noun2}.',
  'The {adjective} way to {verb}.',
];

const MISSION_VERBS = ['build', 'create', 'transform', 'reimagine', 'revolutionize', 'simplify', 'elevate', 'unlock', 'power', 'enable'];
const MISSION_NOUNS = ['innovation', 'experiences', 'solutions', 'possibilities', 'connections', 'potential', 'growth', 'impact'];
const MISSION_ADJECTIVES = ['simple', 'powerful', 'beautiful', 'seamless', 'intelligent', 'sustainable', 'accessible', 'human'];
const MISSION_OUTCOMES = ['achieve more', 'do the impossible', 'reach their potential', 'make a difference', 'build the future', 'change the world'];

const TAGLINE_TEMPLATES = [
  '{adjective}. {adjective2}. {adjective3}.',
  '{verb} {object}.',
  'The {adjective} {noun}.',
  '{noun} reimagined.',
  'Beyond {noun}.',
  'Where {noun} begins.',
  '{verb}. {verb2}. {outcome}.',
  'For those who {verb}.',
];

const TAGLINE_ADJECTIVES = ['Bold', 'Simple', 'Powerful', 'Human', 'Future', 'New', 'Real', 'Pure', 'Smart', 'Fast'];
const TAGLINE_VERBS = ['Build', 'Create', 'Dream', 'Explore', 'Discover', 'Connect', 'Transform', 'Elevate', 'Rise', 'Grow'];

const STORY_TEMPLATES = [
  'Founded in {year}, {name} began with a simple idea: {idea}. Today, we serve {audience} worldwide, helping them {outcome}.',
  'What started as {origin} has grown into {current}. At {name}, we believe {belief}.',
  '{name} was born from {frustration}. We saw {problem} and knew there had to be a better way. That\'s why we built {solution}.',
  'In {year}, our founders asked: "{question}" The answer became {name}.',
];

const LOCATIONS = [
  'San Francisco', 'New York', 'London', 'Berlin', 'Tokyo', 'Singapore',
  'Austin', 'Seattle', 'Amsterdam', 'Stockholm', 'Tel Aviv', 'Sydney',
  'Toronto', 'Paris', 'Copenhagen', 'Melbourne', 'Dublin', 'Barcelona',
];

export function generateBrand(seedState: SeedState): Brand {
  const { pick, rangeInt, shuffle } = seedState;

  const industry = pick(Object.keys(INDUSTRY_DATA) as Industry[]);
  const industryData = INDUSTRY_DATA[industry]!;

  const word = pick(NAME_WORDS);
  const namePattern = pick(industryData.namePatterns);
  const name = namePattern.replace('{word}', word);

  const personality = pick<BrandPersonality>([
    'bold', 'minimal', 'playful', 'sophisticated', 'technical',
    'organic', 'futuristic', 'vintage', 'luxurious', 'rebellious',
    'friendly', 'mysterious', 'elegant', 'raw', 'premium',
  ]);

  const voice = pick<BrandVoice>([
    'authoritative', 'conversational', 'inspiring', 'technical',
    'poetic', 'minimal', 'provocative', 'warm', 'edgy', 'sophisticated',
  ]);

  const targetAudience = pick(industryData.audiences);
  const values = shuffle(industryData.values).slice(0, rangeInt(3, 5));

  const missionTemplate = pick(MISSION_TEMPLATES);
  const mission = missionTemplate
    .replace('{verb}', pick(MISSION_VERBS))
    .replace('{noun}', pick(MISSION_NOUNS))
    .replace('{noun2}', pick(MISSION_NOUNS))
    .replace('{audience}', targetAudience.toLowerCase())
    .replace('{action}', pick(['work', 'live', 'create', 'connect', 'grow']))
    .replace('{outcome}', pick(MISSION_OUTCOMES))
    .replace('{adjective}', pick(MISSION_ADJECTIVES));

  const taglineTemplate = pick(TAGLINE_TEMPLATES);
  const tagline = taglineTemplate
    .replace('{adjective}', pick(TAGLINE_ADJECTIVES))
    .replace('{adjective2}', pick(TAGLINE_ADJECTIVES))
    .replace('{adjective3}', pick(TAGLINE_ADJECTIVES))
    .replace('{verb}', pick(TAGLINE_VERBS))
    .replace('{verb2}', pick(TAGLINE_VERBS))
    .replace('{object}', pick(['the future', 'your vision', 'possibilities', 'without limits']))
    .replace('{noun}', pick(['limits', 'boundaries', 'ordinary', 'tomorrow']))
    .replace('{outcome}', pick(['succeed', 'thrive', 'lead']));

  const founded = rangeInt(2010, 2024);
  const location = pick(LOCATIONS);

  const storyTemplate = pick(STORY_TEMPLATES);
  const story = storyTemplate
    .replace(/{name}/g, name)
    .replace('{year}', String(founded))
    .replace('{idea}', pick(['technology should empower, not complicate', 'great design is accessible to all', 'the best solutions are the simplest']))
    .replace('{audience}', targetAudience.toLowerCase())
    .replace('{outcome}', pick(['achieve their goals', 'do their best work', 'make an impact']))
    .replace('{origin}', pick(['a small team with big ideas', 'a garage project', 'a conversation between friends']))
    .replace('{current}', pick(['a global leader', 'an industry pioneer', 'a movement']))
    .replace('{belief}', pick(['great things happen when people come together', 'simplicity is the ultimate sophistication', 'the future belongs to the bold']))
    .replace('{frustration}', pick(['personal experience', 'industry frustration', 'a gap in the market']))
    .replace('{problem}', pick(['how broken the status quo was', 'countless people struggling', 'an industry stuck in the past']))
    .replace('{solution}', pick(['a new approach', 'something different', 'what you see today']))
    .replace('{question}', pick(['What if there was a better way?', 'Why does this have to be so hard?', 'What would we build if we could start fresh?']));

  const productCount = rangeInt(1, 4);
  const products: Product[] = [];
  const categories = shuffle(industryData.productCategories);

  for (let i = 0; i < productCount; i++) {
    const productSeed = createSeedState(combineSeed(seedState.seed, 'product', String(i)));
    products.push(generateProduct(productSeed, categories[i % categories.length]!, industry));
  }

  return {
    name,
    tagline,
    mission,
    industry,
    personality,
    voice,
    targetAudience,
    products,
    values,
    story,
    founded,
    location,
  };
}

function generateProduct(seed: SeedState, category: string, _industry: Industry): Product {
  const { pick, rangeInt, shuffle, chance } = seed;

  const prefixes = ['Pro', 'Plus', 'Ultra', 'Core', 'Prime', 'Max', 'Elite', 'Edge', 'One', 'X'];
  const suffixes = ['Suite', 'Hub', 'Cloud', 'Platform', 'Engine', 'Studio', 'Lab', 'Base'];

  const name = chance(0.5)
    ? `${pick(prefixes)} ${category}`
    : `${category} ${pick(suffixes)}`;

  const featureCount = rangeInt(3, 6);
  const allFeatures = [
    'Real-time collaboration', 'AI-powered insights', 'Advanced analytics',
    'Custom workflows', 'Enterprise security', 'API access',
    'White-label options', 'Priority support', '99.9% uptime',
    'Unlimited storage', 'Team management', 'Custom integrations',
    'Advanced reporting', 'Role-based access', 'Audit logs',
    'SSO integration', 'Data export', 'Mobile apps',
  ];
  const features = shuffle(allFeatures).slice(0, featureCount);

  const descriptions = [
    `The complete ${category.toLowerCase()} solution for modern teams.`,
    `Everything you need to master ${category.toLowerCase()}.`,
    `${category} reimagined for the way you work.`,
    `The industry-leading ${category.toLowerCase()} platform.`,
  ];

  const prices = ['Free', '$29/mo', '$49/mo', '$99/mo', '$199/mo', '$499/mo', 'Custom', 'Contact Us'];

  return {
    name,
    description: pick(descriptions),
    price: chance(0.8) ? pick(prices) : undefined,
    features,
    category,
  };
}
