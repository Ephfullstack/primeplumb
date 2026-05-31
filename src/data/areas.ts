export interface AreaData {
  slug:        string;
  name:        string;
  county:      string;
  description: string;
  lat:         number;
  lng:         number;
}

export const AREA_LIST: AreaData[] = [
  {
    slug: 'merthyr-tydfil',
    name: 'Merthyr Tydfil',
    county: 'Mid Glamorgan',
    description: 'Our home base. We cover the whole of Merthyr Tydfil, from Cyfarthfa to Trefechan and beyond.',
    lat: 51.7454, lng: -3.3779,
  },
  {
    slug: 'dowlais',
    name: 'Dowlais',
    county: 'Merthyr Tydfil',
    description: 'Fast boiler installation and emergency plumbing in Dowlais and surrounding streets.',
    lat: 51.7612, lng: -3.3481,
  },
  {
    slug: 'aberdare',
    name: 'Aberdare',
    county: 'Rhondda Cynon Taf',
    description: 'Gas Safe boiler installations and plumbing & heating repairs across Aberdare.',
    lat: 51.7148, lng: -3.4430,
  },
  {
    slug: 'tredegar',
    name: 'Tredegar',
    county: 'Blaenau Gwent',
    description: 'Covering Tredegar and the surrounding Sirhowy Valley for new boilers and heating work.',
    lat: 51.7767, lng: -3.2387,
  },
  {
    slug: 'troedyrhiw',
    name: 'Troedyrhiw',
    county: 'Merthyr Tydfil',
    description: 'Local plumbing and boiler specialists serving Troedyrhiw and Merthyr Vale.',
    lat: 51.7129, lng: -3.3547,
  },
  {
    slug: 'aberfan',
    name: 'Aberfan',
    county: 'Merthyr Tydfil',
    description: 'Reliable Gas Safe plumbing and boiler installations in Aberfan and Merthyr Vale.',
    lat: 51.6993, lng: -3.3597,
  },
  {
    slug: 'cyfarthfa',
    name: 'Cyfarthfa',
    county: 'Merthyr Tydfil',
    description: 'Boiler replacement and heating repairs across Cyfarthfa, Merthyr Tydfil.',
    lat: 51.7500, lng: -3.3900,
  },
  {
    slug: 'abercynon',
    name: 'Abercynon',
    county: 'Rhondda Cynon Taf',
    description: 'Fixed-price boiler installations and emergency plumbing in Abercynon.',
    lat: 51.6450, lng: -3.3530,
  },
  {
    slug: 'mountain-ash',
    name: 'Mountain Ash',
    county: 'Rhondda Cynon Taf',
    description: 'Energy-efficient boiler upgrades and plumbing services in Mountain Ash.',
    lat: 51.6813, lng: -3.3735,
  },
  {
    slug: 'pontypridd',
    name: 'Pontypridd',
    county: 'Rhondda Cynon Taf',
    description: 'Gas Safe registered boiler installations and heating repairs in Pontypridd.',
    lat: 51.5999, lng: -3.3427,
  },
];

export function getAreaBySlug(slug: string): AreaData | undefined {
  return AREA_LIST.find(a => a.slug === slug);
}
