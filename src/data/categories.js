export const CATEGORIES = [
  {
    id: 'arbeit',
    name: 'Arbeit und Beruf',
    english: 'Work & Career',
    description: 'Workplace, applications, meetings, and professional life',
  },
  {
    id: 'familie',
    name: 'Familie und Beziehungen',
    english: 'Family & Relationships',
    description: 'Family members, friendships, partnerships, and life events',
  },
  {
    id: 'gesundheit',
    name: 'Gesundheit',
    english: 'Health & Medicine',
    description: 'Doctor visits, symptoms, wellness, and insurance',
  },
  {
    id: 'reisen',
    name: 'Reisen und Verkehr',
    english: 'Travel & Transport',
    description: 'Public transit, tickets, hotels, and directions',
  },
  {
    id: 'wohnen',
    name: 'Wohnen',
    english: 'Housing & Living',
    description: 'Renting, apartments, furniture, and neighbors',
  },
  {
    id: 'bildung',
    name: 'Bildung und Lernen',
    english: 'Education & Learning',
    description: 'School, courses, exams, and language learning',
  },
  {
    id: 'umwelt',
    name: 'Umwelt',
    english: 'Environment & Nature',
    description: 'Climate, recycling, energy, and sustainability',
  },
  {
    id: 'einkaufen',
    name: 'Einkaufen und Konsum',
    english: 'Shopping & Consumerism',
    description: 'Prices, returns, payments, and everyday shopping',
  },
  {
    id: 'freizeit',
    name: 'Freizeit',
    english: 'Leisure & Hobbies',
    description: 'Sports, culture, events, and free time activities',
  },
  {
    id: 'kommunikation',
    name: 'Kommunikation',
    english: 'Communication & Media',
    description: 'Phone calls, emails, internet, and media',
  },
  {
    id: 'gesellschaft',
    name: 'Gesellschaft',
    english: 'Society & Public Life',
    description: 'Community, rules, culture, and civic life',
  },
  {
    id: 'alltag',
    name: 'Alltag',
    english: 'Everyday Life',
    description: 'Daily routines, time, weather, and common tasks',
  },
  {
    id: 'redemittel',
    name: 'Redemittel',
    english: 'Useful Expressions',
    description: 'Opinions, agreements, requests, and exam phrases',
  },
];

export const CATEGORY_MAP = Object.fromEntries(CATEGORIES.map((c) => [c.id, c]));

export const WORD_TYPES = [
  { id: 'all', label: 'All Types' },
  { id: 'noun', label: 'Nouns' },
  { id: 'verb', label: 'Verbs' },
  { id: 'adjective', label: 'Adjectives' },
  { id: 'expression', label: 'Expressions' },
];

export const REDEMITTEL_GROUPS = [
  { id: 'meinung', label: 'Meinung äußern', english: 'Giving opinions' },
  { id: 'zustimmung', label: 'Zustimmung', english: 'Agreeing' },
  { id: 'widerspruch', label: 'Widerspruch', english: 'Disagreeing' },
  { id: 'vorschlaege', label: 'Vorschläge machen', english: 'Making suggestions' },
  { id: 'gruende', label: 'Gründe nennen', english: 'Giving reasons' },
  { id: 'vorteile_nachteile', label: 'Vorteile & Nachteile', english: 'Pros & cons' },
  { id: 'bitten', label: 'Höfliche Bitten', english: 'Polite requests' },
  { id: 'email_formal', label: 'Formelle E-Mails', english: 'Formal emails' },
  { id: 'email_informal', label: 'Informelle E-Mails', english: 'Informal emails' },
  { id: 'planung', label: 'Diskussion & Planung', english: 'Discussion & planning' },
];
