/**
 * Landing copy
 *
 * Seed → every word on the page, written from the blueprint's brand
 * (name, industry, products, voice). Same seed, same words.
 */

import type { ExperienceBlueprint } from '../engine/experiences/types';
import { createRng } from '../engine/experiences/generate';

export interface Feature { title: string; text: string; tag: string }
export interface Stat { value: number; decimals: number; prefix: string; suffix: string; label: string }
export interface Quote { quote: string; name: string; role: string; company: string }
export interface Plan { name: string; price: string; note: string; perks: string[]; featured: boolean }

export interface LandingCopy {
  nav: string[];
  navCta: string;
  eyebrow: string;
  headline: string;
  sub: string;
  ctaPrimary: string;
  ctaSecondary: string;
  meta: string[];
  logos: string[];
  marquee: string[];
  featuresTitle: string;
  featuresIntro: string;
  features: Feature[];
  interlude: string;
  showcase: {
    title: string;
    text: string;
    steps: string[];
    metrics: { label: string; value: string; delta: string }[];
    bars: number[];
    rows: { name: string; status: string; value: string }[];
  };
  stats: Stat[];
  quotes: Quote[];
  plans: Plan[];
  ctaTitle: string;
  ctaText: string;
  footer: { cols: { title: string; links: string[] }[]; email: string; city: string; year: number };
}

const FEATURE_TEXT: Record<string, string> = {
  'Real-time collaboration': 'Everyone sees every change the moment it happens. No refresh, no merge conflicts, no "which version is this?"',
  'AI-powered insights': 'Models trained on your own data surface what matters before you think to ask.',
  'Custom workflows': 'Wire triggers, steps and approvals together visually, then version them like code.',
  'Enterprise security': 'SSO, audit logs and encryption at rest and in transit. On by default, not an upsell.',
  'Infinite scalability': 'From one user to a million without touching a line of configuration.',
  'API-first architecture': 'Every button has an endpoint. Build on top of it, not around it.',
};
const ALL_FEATURES = Object.keys(FEATURE_TEXT);
const TAGS = ['Core', 'New', 'Beta', 'Pro', 'Labs'];

const HEADLINES = [
  (i: string) => `The operating system for ${i}.`,
  (i: string) => `${cap(i)}, without the friction.`,
  (i: string) => `Make ${i} feel inevitable.`,
  (i: string) => `${cap(i)} at the speed of thought.`,
  (i: string) => `Where ${i} teams do their best work.`,
  (i: string) => `The new standard for ${i}.`,
  (i: string) => `Rebuild ${i} from first principles.`,
];

const SUBS = [
  (b: string, i: string, f: string[]) => `${b} gives ${i} teams ${lc(f[0])}, ${lc(f[1])} and ${lc(f[2])}, in one quietly powerful place.`,
  (b: string, i: string, f: string[]) => `From first prototype to global rollout, ${b} handles the hard parts of ${i}: ${lc(f[0])} and ${lc(f[1])} included.`,
  (b: string, i: string, _f: string[]) => `${b} is the platform ambitious ${i} teams use to move faster, think bigger and ship work they are proud of.`,
];

const COMPANIES = ['Northwind', 'Lumen Labs', 'Kestrel', 'Halcyon', 'Parallax', 'Monolith', 'Ferrous', 'Quanta', 'Basalt', 'Tidal', 'Arcadia', 'Meridian', 'Lattice', 'Fieldwork', 'Polar', 'Sable', 'Outpost', 'Juniper'];
const FIRST = ['Mira', 'Kenji', 'Ayla', 'Tomas', 'Noor', 'Ravi', 'Lena', 'Odin', 'Sana', 'Felix', 'Ines', 'Arjun', 'Maya', 'Theo'];
const LAST = ['Okafor', 'Lindqvist', 'Moreau', 'Tanaka', 'Haddad', 'Varga', 'Silva', 'Kapoor', 'Novak', 'Reyes', 'Brandt', 'Achebe'];
const ROLES = ['VP Engineering', 'Head of Design', 'CTO', 'Director of Operations', 'Founder', 'Head of Research', 'Product Lead'];
const CITIES = ['Berlin', 'Lisbon', 'Tokyo', 'Bengaluru', 'Montréal', 'Stockholm', 'Seoul', 'Austin', 'Copenhagen'];
const STEPS = ['Connect your stack in minutes', 'Model your first workflow', 'Invite the whole team', 'Ship, measure, repeat', 'Scale without thinking about it'];
const CTA_PRIMARY = ['Start building', 'Get started free', 'Request access', 'Start your trial', 'Book a demo'];
const CTA_SECONDARY = ['See how it works', 'Watch the film', 'Read the docs', 'Explore the product'];
const CTA_TITLES = [
  (b: string) => `Build what's next with ${b}.`,
  (_b: string) => 'Ready when you are.',
  (b: string) => `Your team, on ${b}.`,
  (_b: string) => 'The future is a click away.',
];
const INTERLUDES = [
  (b: string, s: string) => `${s} ${b} exists to make the hard parts disappear.`,
  (b: string, _s: string) => `We built ${b} for the people doing the work, not the people buying the software.`,
  (_b: string, s: string) => `${s} Everything else is a detail, and we sweat every one of them.`,
];

const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const lc = (s: string | undefined) => (s ?? '').toLowerCase().replace('ai-', 'AI-').replace('api-', 'API-');

export function generateCopy(bp: ExperienceBlueprint): LandingCopy {
  const rng = createRng(bp.seed + ':copy');
  const pick = <T>(a: readonly T[]): T => a[Math.floor(rng() * a.length)]!;
  const shuffle = <T>(a: readonly T[]): T[] => {
    const out = [...a];
    for (let i = out.length - 1; i > 0; i--) {
      const j = Math.floor(rng() * (i + 1));
      [out[i], out[j]] = [out[j]!, out[i]!];
    }
    return out;
  };
  const between = (a: number, b: number) => a + Math.floor(rng() * (b - a + 1));

  const { brand } = bp;
  const product = brand.products[0]!;
  const ind = brand.industry.toLowerCase();
  const slug = brand.name.toLowerCase().replace(/[^a-z]/g, '');
  const featureNames = [...new Set([...product.features, ...shuffle(ALL_FEATURES)])];
  const founded = between(2014, 2022);
  const people = () => `${pick(FIRST)} ${pick(LAST)}`;
  const companies = shuffle(COMPANIES);

  const quoteTemplates = shuffle([
    `We replaced four tools with ${brand.name}. Our team ships twice as often and nobody misses the old way.`,
    `${product.name} is the first thing I open in the morning. It simply gets out of the way.`,
    `${featureNames[0]} alone paid for the whole thing in the first month.`,
    `I've never seen a team adopt a tool this fast. Two weeks in, it was just how we work.`,
    `${brand.name} feels like it was built by people who have actually done this job.`,
    `The craft is obvious everywhere you look. It's the rare tool our engineers and designers both love.`,
  ]);

  const bars = Array.from({ length: 14 }, (_, i) => 0.25 + 0.6 * Math.abs(Math.sin(i * 0.7 + rng() * 2)) * (0.5 + i / 28));

  return {
    nav: shuffle(['Product', 'Features', 'Customers', 'Pricing', 'Docs', 'Company']).slice(0, 4),
    navCta: pick(['Sign in', 'Get started', 'Try it free']),
    eyebrow: pick([`${brand.industry} · ${product.name}`, `New — ${product.name} ${between(2, 5)}.0`, `${brand.tagline}`]),
    headline: pick(HEADLINES)(ind),
    sub: pick(SUBS)(brand.name, ind, featureNames),
    ctaPrimary: pick(CTA_PRIMARY),
    ctaSecondary: pick(CTA_SECONDARY),
    meta: [`Est. ${founded}`, pick(CITIES), `v${between(2, 9)}.${between(0, 9)}`],
    logos: companies.slice(0, 6),
    marquee: [brand.name, brand.tagline.replace(/\.$/, ''), product.name],
    featuresTitle: pick(['Everything you need.\nNothing you don\'t.', `Built for how ${ind} really works.`, 'Power, without the complexity.', 'Small details. Big difference.']),
    featuresIntro: `${product.description} ${brand.voice}`,
    features: featureNames.slice(0, 6).map((title) => ({ title, text: FEATURE_TEXT[title] ?? 'Designed to disappear into the way you already work.', tag: pick(TAGS) })),
    interlude: pick(INTERLUDES)(brand.name, brand.story),
    showcase: {
      title: pick([`Meet ${product.name}.`, `One surface for all of ${ind}.`, 'See everything. Miss nothing.']),
      text: `${product.description} Every run, every change and every decision lives in one place your whole team can read.`,
      steps: shuffle(STEPS).slice(0, 3),
      metrics: [
        { label: pick(['Throughput', 'Runs today', 'Events']), value: `${between(12, 98)}.${between(1, 9)}k`, delta: `+${between(4, 38)}%` },
        { label: pick(['Latency', 'Cycle time', 'Time to ship']), value: `${between(18, 240)}ms`, delta: `−${between(8, 52)}%` },
        { label: pick(['Efficiency', 'Accuracy', 'Uptime']), value: `${between(91, 99)}.${between(1, 9)}%`, delta: `+${between(1, 6)}.${between(0, 9)}%` },
      ],
      bars,
      rows: Array.from({ length: 4 }, (_, i) => ({
        name: `${slug.slice(0, 5)}-${pick(['core', 'edge', 'sync', 'node', 'flow'])}-${String(i + 1).padStart(2, '0')}`,
        status: pick(['Live', 'Live', 'Syncing', 'Queued']),
        value: `${between(1, 99)}.${between(0, 9)}k`,
      })),
    },
    stats: [
      { value: 1.5 + between(5, 40) / 10, decimals: 1, prefix: '', suffix: '×', label: 'faster from idea to release' },
      { value: 99.9 + between(0, 9) / 100, decimals: 2, prefix: '', suffix: '%', label: 'uptime over the last year' },
      { value: between(12, 640), decimals: 0, prefix: '', suffix: 'k', label: `teams building on ${brand.name}` },
      { value: between(2, 90), decimals: 0, prefix: '$', suffix: 'M', label: 'saved by customers in 2026' },
    ],
    quotes: quoteTemplates.slice(0, 3).map((quote, i) => ({ quote, name: people(), role: pick(ROLES), company: companies[6 + i]! })),
    plans: [
      { name: 'Starter', price: '$0', note: 'For side projects and the curious', perks: ['1 workspace', 'Community support', featureNames[0]!], featured: false },
      { name: 'Team', price: `$${between(9, 39)}`, note: 'Per seat, per month', perks: ['Unlimited workspaces', 'Priority support', featureNames[1]!, featureNames[2]!], featured: true },
      { name: 'Enterprise', price: 'Custom', note: 'For organisations at scale', perks: ['SSO & audit logs', 'Dedicated engineer', '99.99% uptime SLA'], featured: false },
    ],
    ctaTitle: pick(CTA_TITLES)(brand.name),
    ctaText: `Join the ${between(12, 640)},000 people already using ${product.name}. Free for 14 days, no card required.`,
    footer: {
      cols: [
        { title: 'Product', links: ['Overview', 'Features', 'Pricing', 'Changelog'] },
        { title: 'Company', links: ['About', 'Careers', 'Press', 'Contact'] },
        { title: 'Resources', links: ['Docs', 'Guides', 'Status', 'Security'] },
      ],
      email: `hello@${slug}.io`,
      city: pick(CITIES),
      year: 2026,
    },
  };
}
