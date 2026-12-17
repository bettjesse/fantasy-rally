const FALLBACK = '/images/wrc-banner.jpeg';

export type Surface = 'Tarmac' | 'Gravel' | 'Snow' | 'Mixed';

interface RallyInfo {
  surface: Surface;
  blurb: string;
  image?: string;
}

// Keyed by rally country as stored in the API; rounds without a photo use the WRC banner
const byCountry: Record<string, RallyInfo> = {
  Monaco: {
    surface: 'Mixed',
    blurb: 'Icy mountain passes and tyre gambles in the Alps. The season opener.',
    image: '/images/monte.jpeg',
  },
  Sweden: {
    surface: 'Snow',
    blurb: 'Studded tyres, snowbanks and the fastest winter stages of the year.',
    image: '/images/sweden.jpeg',
  },
  Kenya: {
    surface: 'Gravel',
    blurb: 'Rough savannah tracks, fesh-fesh dust and wildlife at the roadside.',
    image: '/images/safari.jpeg',
  },
  Croatia: {
    surface: 'Tarmac',
    blurb: 'Bumpy, twisty asphalt through hills and stone villages near Zagreb.',
    image: '/images/rallies/croatia.png',
  },
  Spain: {
    surface: 'Tarmac',
    blurb: 'Smooth, grippy volcanic roads on Gran Canaria. Pure tarmac speed.',
    image: '/images/rallies/canarias.png',
  },
  Japan: {
    surface: 'Tarmac',
    blurb: 'Narrow, wet forest roads in Aichi. One mistake ends your rally.',
    image: '/images/rallies/japan.png',
  },
  Greece: { surface: 'Gravel', blurb: 'The Rally of Gods: rocky, hot and brutal on cars and tyres.' },
  Italy: { surface: 'Gravel', blurb: 'Sandy, rutted tracks through the Sardinian scrub.' },
  Estonia: { surface: 'Gravel', blurb: 'Fast, flowing gravel with big jumps. Tänak’s home event.' },
  Finland: { surface: 'Gravel', blurb: 'The Grand Prix on gravel: blind crests, huge jumps, flat out.' },
  USA: { surface: 'Gravel', blurb: 'WRC’s American comeback on wide, fast gravel roads.' },
  'United Kingdom': { surface: 'Gravel', blurb: 'Muddy, slippery Scottish forests in changeable weather.' },
  Paraguay: { surface: 'Gravel', blurb: 'Red-earth roads that turn treacherous when the rain comes.' },
  Chile: { surface: 'Gravel', blurb: 'Smooth, fast gravel through eucalyptus forests in Biobío.' },
  'Saudi Arabia': { surface: 'Gravel', blurb: 'Desert stages and sandy tracks. The season finale.' },
};

export const rallyInfoFor = (country?: string) => (country ? byCountry[country] : undefined);

export const rallyImageFor = (country?: string) => rallyInfoFor(country)?.image ?? FALLBACK;
