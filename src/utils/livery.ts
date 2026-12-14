export interface Livery {
  body: string;
  accent: string;
}

// Approximate team colours, keyed by constructor name as stored in the API
const liveries: Record<string, Livery> = {
  'Toyota Racing': { body: '#f5f5f5', accent: '#e10a1d' },
  'Gazoo Racing Toyota': { body: '#1c1c1c', accent: '#e10a1d' },
  'Hyundai Motorsport': { body: '#0b2a5b', accent: '#ff7a1a' },
  'M-Sport Ford': { body: '#1d4fa8', accent: '#ffffff' },
  'Project Rally One': { body: '#1f8f55', accent: '#f5f5f5' },
};

// Constructors added later still get a stable colour from their name
const fallback = (name: string): Livery => {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) % 360;
  return { body: `hsl(${hash} 55% 35%)`, accent: '#f5f5f5' };
};

export const liveryFor = (team?: string): Livery | undefined => (team ? (liveries[team] ?? fallback(team)) : undefined);
