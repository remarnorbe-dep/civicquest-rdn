import type {
  CitizenIdeology,
  CitizenKinship,
  CitizenLivelihood,
  CitizenPriority,
  CitizenProfile,
  LipunanKey,
  LipunanMetrics,
  NationalEvent,
  NationZone,
  RemittanceTier
} from '../types';

export interface LipunanMeta {
  key: LipunanKey;
  label: string;
  shortLabel: string;
  scope: string;
  pillarStat: 'integrity' | 'malasakit' | 'foresight';
  crisisText: string;
  milestoneText: string;
  isNationAddition?: boolean;
}

export const LIPUNAN_META: LipunanMeta[] = [
  {
    key: 'pamumuno_at_kaban',
    label: 'Pamumuno at Kaban',
    shortLabel: 'Pamumuno',
    scope: 'Electoral integrity, transparent budgets, anti-corruption',
    pillarStat: 'integrity',
    crisisText: 'Budget leaks cut positive policy gains by 35%.',
    milestoneText: 'Clean audits boost Trust +3/wk nationwide.'
  },
  {
    key: 'batas_at_karapatan',
    label: 'Batas at Karapatan',
    shortLabel: 'Batas',
    scope: 'Equal legal protection, due process, checks on power',
    pillarStat: 'integrity',
    crisisText: 'Selective justice drains Happiness -4/wk.',
    milestoneText: 'Due process lowers Kinship bloc hostility.'
  },
  {
    key: 'serbisyo_publiko',
    label: 'Serbisyo Publiko',
    shortLabel: 'Serbisyo',
    scope: 'Schools, clinics, roads, water, power, digital infra',
    pillarStat: 'foresight',
    crisisText: 'Utility failure drains Happiness -4/wk.',
    milestoneText: 'Strong services boost Intelligence +2/wk.'
  },
  {
    key: 'kabuhayan_at_ekonomiya',
    label: 'Kabuhayan at Ekonomiya',
    shortLabel: 'Kabuhayan',
    scope: 'Fair taxation, enterprise, jobs, market stability',
    pillarStat: 'foresight',
    crisisText: 'Economic slump drains Finances -3/wk for workers.',
    milestoneText: 'Thriving trade cuts Patronage -3/wk.'
  },
  {
    key: 'kalusugan_at_kapakanan',
    label: 'Kalusugan at Kapakanan',
    shortLabel: 'Kalusugan',
    scope: 'Preventive care, sanitation, nutrition, safety nets',
    pillarStat: 'malasakit',
    crisisText: 'Outbreaks drop Health -5 & Finances -2/wk.',
    milestoneText: 'Safety nets lift Health +2/wk for low-income cohorts.'
  },
  {
    key: 'katotohanan_at_diskurso',
    label: 'Katotohanan at Diskurso',
    shortLabel: 'Katotohanan',
    scope: 'Fact-checked debate, media literacy, anti-disinformation',
    pillarStat: 'integrity',
    crisisText: 'Rumor fog doubles backlash on hard policy choices.',
    milestoneText: 'Fact-checked consensus blocks fake-news panics.'
  },
  {
    key: 'kalikasan_at_kahandaan',
    label: 'Kalikasan at Kahandaan',
    shortLabel: 'Kalikasan',
    scope: 'Watersheds, waste management, hazard & disaster readiness',
    pillarStat: 'foresight',
    crisisText: 'Disasters deal 2x damage to Finances & Health.',
    milestoneText: 'Preparedness drills cut disaster losses by 60%.'
  },
  {
    key: 'tiwala_at_bayanihan',
    label: 'Tiwala at Bayanihan',
    shortLabel: 'Bayanihan',
    scope: 'Inter-bloc solidarity, civic trust, volunteerism',
    pillarStat: 'malasakit',
    crisisText: 'Kanya-kanya apathy stalls collective action.',
    milestoneText: 'High solidarity boosts positive policy gains by +20%.'
  },
  {
    key: 'edukasyon_at_inobasyon',
    label: 'Edukasyon at Inobasyon',
    shortLabel: 'Edukasyon',
    scope: 'National literacy, STEM/tech workforce, R&D capability',
    pillarStat: 'foresight',
    crisisText: 'Skills lag drains Intelligence -2/wk.',
    milestoneText: 'Knowledge surge boosts quiz/quest gains +25%.',
    isNationAddition: true
  },
  {
    key: 'soberanya_at_ugnayang_panlabas',
    label: 'Soberanya at Ugnayang Panlabas',
    shortLabel: 'Soberanya',
    scope: 'Territorial integrity, diplomacy, fair trade pacts',
    pillarStat: 'integrity',
    crisisText: 'Geopolitical shocks drain Security -4/wk.',
    milestoneText: 'Stable alliances lift Finances & Affinity +2/wk.',
    isNationAddition: true
  }
];

export const LIPUNAN_KEYS: LipunanKey[] = LIPUNAN_META.map((m) => m.key);

export const INITIAL_LIPUNAN: LipunanMetrics = {
  pamumuno_at_kaban: 20,
  batas_at_karapatan: 20,
  serbisyo_publiko: 20,
  kabuhayan_at_ekonomiya: 20,
  kalusugan_at_kapakanan: 20,
  katotohanan_at_diskurso: 20,
  kalikasan_at_kahandaan: 20,
  tiwala_at_bayanihan: 20,
  edukasyon_at_inobasyon: 20,
  soberanya_at_ugnayang_panlabas: 20
};

interface ArchetypeTemplate {
  archetype: string;
  zone: NationZone;
  livelihood: CitizenLivelihood;
  defaultPriority: CitizenPriority;
}

export const ARCHETYPE_TEMPLATES: ArchetypeTemplate[] = [
  { archetype: 'Palay Farmers', zone: 'Agricultural', livelihood: 'Farming', defaultPriority: 'Livelihood' },
  { archetype: 'Artisanal Fisherfolk', zone: 'Coastal', livelihood: 'Farming', defaultPriority: 'Environment' },
  { archetype: 'Wet Market Vendors', zone: 'Trade Hub', livelihood: 'Retail', defaultPriority: 'Livelihood' },
  { archetype: 'TODA Tricycle Drivers', zone: 'Trade Hub', livelihood: 'Transport', defaultPriority: 'Infrastructure' },
  { archetype: 'Public School Teachers', zone: 'Metro Core', livelihood: 'Public Service', defaultPriority: 'Education' },
  { archetype: 'Barangay Health Workers', zone: 'Agricultural', livelihood: 'Public Service', defaultPriority: 'Health' },
  { archetype: 'High School Students', zone: 'Metro Core', livelihood: 'Unemployed', defaultPriority: 'Education' },
  { archetype: 'Full-Time Housewives', zone: 'Agricultural', livelihood: 'Unemployed', defaultPriority: 'Health' },
  { archetype: 'Riverside Informal Settlers', zone: 'Coastal', livelihood: 'Labor', defaultPriority: 'Peace' },
  { archetype: 'OFW Families', zone: 'Trade Hub', livelihood: 'Business', defaultPriority: 'Livelihood' },
  { archetype: 'BPO & Remote Workers', zone: 'Metro Core', livelihood: 'Retail', defaultPriority: 'Infrastructure' },
  { archetype: 'Industrial Factory Laborers', zone: 'Trade Hub', livelihood: 'Labor', defaultPriority: 'Livelihood' },
  { archetype: 'Small Tech Entrepreneurs', zone: 'Metro Core', livelihood: 'Business', defaultPriority: 'Infrastructure' },
  { archetype: 'Indigenous Peoples Elders', zone: 'Upland', livelihood: 'Farming', defaultPriority: 'Environment' },
  { archetype: 'Coastal Port Workers', zone: 'Coastal', livelihood: 'Labor', defaultPriority: 'Infrastructure' },
  { archetype: 'Senior Retirees', zone: 'Metro Core', livelihood: 'Unemployed', defaultPriority: 'Health' },
  { archetype: 'Healthcare Nurses', zone: 'Trade Hub', livelihood: 'Public Service', defaultPriority: 'Health' },
  { archetype: 'Agrarian Youth', zone: 'Upland', livelihood: 'Farming', defaultPriority: 'Education' },
  { archetype: 'Micro-Entrepreneurs', zone: 'Agricultural', livelihood: 'Retail', defaultPriority: 'Livelihood' },
  { archetype: 'Overseas Filipino Workers', zone: 'Coastal', livelihood: 'Labor', defaultPriority: 'Peace' }
];

const IDEOLOGIES: CitizenIdeology[] = ['Reformist', 'Traditional', 'Populist', 'Pro-Market'];
const KINSHIPS: CitizenKinship[] = ['Bloc A', 'Bloc B', 'Civic/Faith', 'Independent'];
const REMITTANCES: RemittanceTier[] = ['None', 'Occasional', 'Regular'];
const PRIORITIES: CitizenPriority[] = [
  'Livelihood',
  'Health',
  'Peace',
  'Environment',
  'Education',
  'Infrastructure'
];

function createSeededRandom(seedKey: string): () => number {
  let hash = 2166136261;
  for (let i = 0; i < seedKey.length; i++) {
    hash ^= seedKey.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  let state = hash >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function generateSeedCitizens(studentId: string): CitizenProfile[] {
  const rand = createSeededRandom(`nation-v2:${studentId || 'guest'}`);
  const jitter = () => Math.round((rand() - 0.5) * 10); // -5 to +5
  const citizens: CitizenProfile[] = [];

  ARCHETYPE_TEMPLATES.forEach((tpl, aIdx) => {
    for (let copy = 0; copy < 5; copy++) {
      const idx = aIdx * 5 + copy + 1;
      const priority =
        copy < 3
          ? tpl.defaultPriority
          : PRIORITIES[Math.floor(rand() * PRIORITIES.length)];

      citizens.push({
        id: `cit-${String(idx).padStart(3, '0')}`,
        archetype: tpl.archetype,
        zone: tpl.zone,
        livelihood: tpl.livelihood,
        ideology: IDEOLOGIES[Math.floor(rand() * IDEOLOGIES.length)],
        priority,
        kinship: KINSHIPS[Math.floor(rand() * KINSHIPS.length)],
        remittances:
          tpl.archetype.includes('OFW') || tpl.archetype.includes('Overseas')
            ? 'Regular'
            : REMITTANCES[Math.floor(rand() * REMITTANCES.length)],
        persuadability: Math.round(35 + rand() * 55),
        // Start low (15-25) so player decisions visibly lift the nation
        health: 20 + jitter(),
        intelligence: 20 + jitter(),
        finances: 20 + jitter(),
        security: 20 + jitter(),
        happiness: 20 + jitter(),
        affinity: 20 + jitter(),
        trust: 20 + jitter(),
        // Patronage is inverted (lower is better), so start high (73-83)
        patronage: 78 + jitter(),
        bayanihan: 20 + jitter(),
        discernment: 20 + jitter(),
        scrutiny: 20 + jitter(),
        participation: 20 + jitter()
      });
    }
  });

  return citizens;
}

export const SEED_NATIONAL_EVENTS: NationalEvent[] = [
  {
    id: 'evt-national-budget-hearing-1',
    title: 'National Budget Transparency Hearing',
    description:
      'Citizens across all zones are watching congressional hearings on infrastructure and health allocations. Clear audits boost trust; vague promises fuel skepticism.',
    category: 'Governance',
    affected_zone: '',
    metric_deltas: { pamumuno_at_kaban: -2, katotohanan_at_diskurso: -2 },
    citizen_deltas: { scrutiny: 3, trust: -2 },
    is_active: true
  },
  {
    id: 'evt-coastal-typhoon-watch-1',
    title: 'Super Typhoon Watch in Archipelagic Coast',
    description:
      'Signal warnings are raised along coastal communities and ports. Strong disaster readiness cuts losses sharply.',
    category: 'Disaster',
    affected_zone: 'Coastal',
    metric_deltas: { kalikasan_at_kahandaan: -3 },
    citizen_deltas: { security: -4, finances: -3, health: -2 },
    is_active: true
  }
];