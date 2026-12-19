/**
 * Content Generator
 *
 * Believable content for believable companies.
 * No lorem ipsum. No generic AI marketing.
 */

import type {
  SeedState,
  Brand,
  CreativeDirection,
  LayoutBlueprint,
  ContentBlueprint,
  PageContent,
  NavigationContent,
  FooterContent,
  MetaContent,
  SectionContent,
  ContentItem,
} from '../types';
import { combineSeed, createSeedState } from '../seed';

const HEADLINE_PATTERNS: Record<string, string[]> = {
  hero: [
    '{verb} the {noun}',
    '{adjective}. {adjective2}. {noun}.',
    'The {adjective} way to {verb}',
    '{noun} {verb_past}',
    'Where {noun} meets {noun2}',
    'Beyond {noun}',
    '{verb} without limits',
    'The future of {noun}',
  ],
  statement: [
    'We believe in {noun}',
    '{noun} is everything',
    'Built for {audience}',
    'Designed with {noun} in mind',
    'The {noun} you deserve',
    '{noun} reimagined',
  ],
  features: [
    'Everything you need',
    'Built to {verb}',
    'Powerful {noun}',
    '{adjective} by design',
    'The complete {noun}',
  ],
  products: [
    'Solutions that {verb}',
    'Find your {noun}',
    'Built for every {noun}',
    '{noun} for everyone',
  ],
  testimonials: [
    'Trusted by {audience}',
    'What {audience} say',
    'Join {number} {audience}',
    'Loved by {audience}',
  ],
  cta: [
    'Ready to {verb}?',
    'Start your {noun}',
    'Join the {noun}',
    'Get started today',
    'The future is waiting',
    'Let\'s {verb}',
  ],
  stats: [
    'By the numbers',
    'Our impact',
    'The results speak',
    '{noun} that matter',
  ],
};

const VERBS = ['build', 'create', 'transform', 'elevate', 'unlock', 'discover', 'scale', 'grow', 'achieve', 'lead', 'innovate', 'connect'];
const VERBS_PAST = ['reimagined', 'redefined', 'transformed', 'elevated', 'simplified', 'evolved'];
const NOUNS = ['future', 'potential', 'growth', 'innovation', 'excellence', 'success', 'impact', 'vision', 'possibility', 'experience'];
const ADJECTIVES = ['Simple', 'Powerful', 'Beautiful', 'Fast', 'Secure', 'Intelligent', 'Seamless', 'Bold', 'Human', 'Modern'];

const STAT_TEMPLATES = [
  { value: '{number}+', label: '{noun}' },
  { value: '{number}%', label: '{action}' },
  { value: '{number}x', label: '{comparison}' },
  { value: '${number}M', label: '{noun}' },
  { value: '{number}K+', label: '{noun}' },
];

const STAT_NOUNS = ['customers', 'users', 'companies', 'countries', 'projects', 'integrations', 'partners'];
const STAT_ACTIONS = ['faster delivery', 'cost reduction', 'efficiency gain', 'time saved', 'satisfaction rate'];
const STAT_COMPARISONS = ['faster than before', 'more efficient', 'better results', 'higher engagement'];

const TESTIMONIAL_TEMPLATES = [
  '"{product} has completely transformed how we {action}. {result}."',
  '"We\'ve seen {result} since switching to {product}. {endorsement}."',
  '"{product} is exactly what we needed. {benefit}."',
  '"The team at {company} truly understands {need}. {result}."',
];

const TESTIMONIAL_ACTIONS = ['work', 'operate', 'serve customers', 'manage projects', 'collaborate', 'scale', 'grow'];
const TESTIMONIAL_RESULTS = [
  'Our productivity has increased by 40%',
  'We\'ve saved countless hours',
  'The results speak for themselves',
  'Our team has never been more aligned',
  'Revenue has doubled in 6 months',
];
const TESTIMONIAL_ENDORSEMENTS = [
  'Highly recommended',
  'Can\'t imagine going back',
  'Game changer',
  'Worth every penny',
  'Essential for any serious team',
];
const TESTIMONIAL_BENEFITS = [
  'Simple yet powerful',
  'The UI is intuitive and the features are robust',
  'Setup took minutes, not weeks',
  'Finally, a tool that works the way we do',
];

const NAMES = [
  'Sarah Chen', 'Michael Roberts', 'Emily Nakamura', 'James O\'Brien', 'Priya Patel',
  'David Kim', 'Lisa Thompson', 'Alex Rivera', 'Rachel Martinez', 'Thomas Anderson',
  'Maria Garcia', 'Chris Lee', 'Anna Johansson', 'Marcus Williams', 'Sofia Rodriguez',
];
const TITLES = [
  'CEO', 'CTO', 'VP Engineering', 'Head of Product', 'Director of Operations',
  'Founder', 'Co-founder', 'Chief Product Officer', 'VP Marketing', 'Head of Design',
];
const COMPANIES = [
  'Stripe', 'Linear', 'Vercel', 'Figma', 'Notion', 'Slack', 'Airtable', 'Webflow',
  'Framer', 'Loom', 'Miro', 'Pitch', 'Coda', 'Retool', 'Superside', 'Abstract',
];

const NAV_ITEMS = ['Product', 'Features', 'Pricing', 'Company', 'Resources', 'Docs', 'Blog', 'Careers', 'Contact'];

const FOOTER_COLUMNS = [
  { title: 'Product', links: ['Features', 'Integrations', 'Pricing', 'Changelog', 'Roadmap'] },
  { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact', 'Partners'] },
  { title: 'Resources', links: ['Documentation', 'Guides', 'Blog', 'Community', 'Support'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security', 'Compliance', 'Cookies'] },
];

export function generateContent(
  seed: SeedState,
  brand: Brand,
  _creative: CreativeDirection,
  layout: LayoutBlueprint
): ContentBlueprint {
  const pages = generatePages(seed, brand, layout);
  const navigation = generateNavigation(seed, brand);
  const footer = generateFooter(seed, brand);
  const meta = generateMeta(seed, brand);

  return {
    pages,
    navigation,
    footer,
    meta,
  };
}

function generatePages(
  seed: SeedState,
  brand: Brand,
  layout: LayoutBlueprint
): PageContent[] {
  const sections = layout.sections.map((section, index) => {
    const sectionSeed = createSeedState(combineSeed(seed.seed, 'content', String(index)));
    return generateSectionContentFull(sectionSeed, section.type, brand);
  });

  return [{
    id: 'home',
    title: brand.name,
    sections,
  }];
}

function generateSectionContentFull(
  seed: SeedState,
  sectionType: string,
  brand: Brand
): SectionContent {
  const { pick, rangeInt } = seed;

  const headlinePatterns = HEADLINE_PATTERNS[sectionType] || HEADLINE_PATTERNS.statement!;
  const headlinePattern = pick(headlinePatterns);

  const headline = headlinePattern
    .replace('{verb}', pick(VERBS))
    .replace('{verb_past}', pick(VERBS_PAST))
    .replace('{noun}', pick(NOUNS))
    .replace('{noun2}', pick(NOUNS))
    .replace('{adjective}', pick(ADJECTIVES))
    .replace('{adjective2}', pick(ADJECTIVES))
    .replace('{audience}', brand.targetAudience.toLowerCase())
    .replace('{number}', String(rangeInt(100, 10000)));

  let items: ContentItem[] | undefined;

  switch (sectionType) {
    case 'features':
      items = generateFeatureItems(seed, brand);
      break;
    case 'stats':
      items = generateStatItems(seed);
      break;
    case 'testimonials':
      items = generateTestimonialItems(seed, brand);
      break;
    case 'products':
      items = brand.products.map(p => ({
        title: p.name,
        description: p.description,
      }));
      break;
    case 'team':
      items = generateTeamItems(seed);
      break;
    case 'process':
      items = generateProcessItems(seed);
      break;
  }

  return {
    headline,
    subheadline: generateSubheadline(seed, sectionType, brand),
    body: sectionType === 'story' ? brand.story : undefined,
    items,
  };
}

function generateSubheadline(seed: SeedState, sectionType: string, brand: Brand): string {
  const { pick } = seed;

  const subheadlines: Record<string, string[]> = {
    hero: [
      brand.mission,
      `${brand.targetAudience} trust us to ${pick(VERBS)} their ${pick(NOUNS)}.`,
      `The ${pick(ADJECTIVES).toLowerCase()} way to ${pick(VERBS)}.`,
    ],
    statement: [
      `At ${brand.name}, we believe ${pick(NOUNS)} matters.`,
      brand.values.slice(0, 3).join('. ') + '.',
    ],
    features: [
      `Everything you need to ${pick(VERBS)} your ${pick(NOUNS)}.`,
      `Built with ${pick(ADJECTIVES).toLowerCase()} design and powerful capabilities.`,
    ],
    products: [
      `Solutions designed for ${brand.targetAudience.toLowerCase()}.`,
      `Find the perfect fit for your ${pick(NOUNS)}.`,
    ],
    cta: [
      `Join thousands of ${brand.targetAudience.toLowerCase()} who trust ${brand.name}.`,
      `Start your ${pick(NOUNS)} journey today.`,
    ],
    testimonials: [
      `Hear from ${brand.targetAudience.toLowerCase()} who have ${pick(VERBS_PAST)} their ${pick(NOUNS)}.`,
    ],
    stats: [
      `Numbers that demonstrate our commitment to ${pick(NOUNS)}.`,
    ],
  };

  const options = subheadlines[sectionType] || [`${brand.name} helps you ${pick(VERBS)}.`];
  return pick(options);
}

function generateFeatureItems(seed: SeedState, brand: Brand): ContentItem[] {
  const { rangeInt, shuffle } = seed;

  const featureCount = rangeInt(3, 6);
  const allFeatures = brand.products[0]?.features || [];

  const icons = ['⚡', '🔒', '🚀', '💎', '🎯', '✨', '🔮', '⭐', '🌟', '💫'];

  return shuffle(allFeatures).slice(0, featureCount).map((feature, i) => ({
    title: feature.split(' ').slice(0, 3).join(' '),
    description: feature,
    icon: icons[i % icons.length],
  }));
}

function generateStatItems(seed: SeedState): ContentItem[] {
  const { pick, rangeInt } = seed;

  const statCount = rangeInt(3, 5);
  const stats: ContentItem[] = [];

  for (let i = 0; i < statCount; i++) {
    const template = pick(STAT_TEMPLATES);
    const value = template.value
      .replace('{number}', String(rangeInt(10, 999)));

    const label = template.label
      .replace('{noun}', pick(STAT_NOUNS))
      .replace('{action}', pick(STAT_ACTIONS))
      .replace('{comparison}', pick(STAT_COMPARISONS));

    stats.push({
      title: value,
      description: label,
    });
  }

  return stats;
}

function generateTestimonialItems(seed: SeedState, brand: Brand): ContentItem[] {
  const { pick, rangeInt } = seed;

  const count = rangeInt(2, 4);
  const testimonials: ContentItem[] = [];

  const usedNames = new Set<string>();

  for (let i = 0; i < count; i++) {
    const template = pick(TESTIMONIAL_TEMPLATES);

    let name = pick(NAMES);
    while (usedNames.has(name)) {
      name = pick(NAMES);
    }
    usedNames.add(name);

    const title = pick(TITLES);
    const company = pick(COMPANIES);

    const quote = template
      .replace('{product}', brand.name)
      .replace('{company}', brand.name)
      .replace('{action}', pick(TESTIMONIAL_ACTIONS))
      .replace('{result}', pick(TESTIMONIAL_RESULTS))
      .replace('{endorsement}', pick(TESTIMONIAL_ENDORSEMENTS))
      .replace('{benefit}', pick(TESTIMONIAL_BENEFITS))
      .replace('{need}', pick(NOUNS));

    testimonials.push({
      title: quote,
      description: `${name}, ${title} at ${company}`,
    });
  }

  return testimonials;
}

function generateTeamItems(seed: SeedState): ContentItem[] {
  const { pick, rangeInt, shuffle } = seed;

  const count = rangeInt(3, 6);
  const team: ContentItem[] = [];

  const shuffledNames = shuffle([...NAMES]).slice(0, count);

  for (let i = 0; i < count; i++) {
    team.push({
      title: shuffledNames[i]!,
      description: pick(TITLES),
    });
  }

  return team;
}

function generateProcessItems(seed: SeedState): ContentItem[] {
  const { rangeInt } = seed;

  const steps = [
    { title: 'Discovery', description: 'We learn about your needs and goals' },
    { title: 'Strategy', description: 'We create a plan tailored to you' },
    { title: 'Design', description: 'We craft the perfect solution' },
    { title: 'Development', description: 'We build with precision' },
    { title: 'Launch', description: 'We bring your vision to life' },
    { title: 'Support', description: 'We ensure continued success' },
  ];

  const count = rangeInt(3, 5);
  return steps.slice(0, count);
}

function generateNavigation(seed: SeedState, brand: Brand): NavigationContent {
  const { pick, rangeInt, shuffle } = seed;

  const itemCount = rangeInt(3, 5);
  const items = shuffle([...NAV_ITEMS]).slice(0, itemCount).map(label => ({
    label,
    href: `/${label.toLowerCase()}`,
  }));

  return {
    logo: brand.name,
    items,
    cta: {
      label: pick(['Get Started', 'Try Free', 'Sign Up', 'Start Now']),
      href: '/signup',
    },
  };
}

function generateFooter(seed: SeedState, brand: Brand): FooterContent {
  const { rangeInt, shuffle } = seed;

  const columnCount = rangeInt(2, 4);
  const columns = shuffle([...FOOTER_COLUMNS]).slice(0, columnCount).map(col => ({
    title: col.title,
    links: col.links.map(label => ({
      label,
      href: `/${label.toLowerCase().replace(/\s+/g, '-')}`,
    })),
  }));

  const socialPlatforms = ['Twitter', 'LinkedIn', 'GitHub', 'Discord', 'YouTube', 'Instagram'];
  const socialCount = rangeInt(3, 5);
  const social = shuffle(socialPlatforms).slice(0, socialCount).map(platform => ({
    platform,
    url: `https://${platform.toLowerCase()}.com/${brand.name.toLowerCase().replace(/\s+/g, '')}`,
  }));

  return {
    columns,
    social,
    copyright: `© ${new Date().getFullYear()} ${brand.name}. All rights reserved.`,
  };
}

function generateMeta(_seed: SeedState, brand: Brand): MetaContent {

  return {
    title: `${brand.name} — ${brand.tagline}`,
    description: brand.mission,
    keywords: [...brand.values, brand.industry, ...brand.products.map(p => p.category)],
  };
}
