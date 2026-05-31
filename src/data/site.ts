export const SITE = {
  name:        'PrimePlumb',
  tagline:     'Warm Homes, Lower Bills.',
  taglineLong: 'Keeping Homes Warm, Keeping Bills Low!',
  owner:       'Nathan Davies',
  phone:       '07508 767023',
  phoneLink:   'tel:+447508767023',
  email:       'nathan.davies@prime-plumb.com',
  address: {
    line1:    '24 Ty Newydd Heights, Trefechan',
    city:     'Merthyr Tydfil',
    county:   'South Wales',
    postcode: 'CF48 2AN',
    country:  'GB',
    full:     '24 Ty Newydd Heights, Trefechan, Merthyr Tydfil, CF48 2AN',
  },
  gasSafe: '',  // populate when Nathan provides the number — not currently displayed
  hours: {
    weekdays:  'Mon–Fri: 8am–6pm',
    saturday:  'Sat: 9am–4pm',
    sunday:    'Sun: Emergency only',
    emergency: '24/7 emergency call-outs available',
  },
  facebook:  'https://www.facebook.com/profile.php?id=61575442135474',
  instagram: 'https://www.instagram.com/prime.plumb.installations/',
  domain:    'prime-plumb.com',
  // Set via .env — see .env.example
  webhookUrl: import.meta.env.PUBLIC_WEBHOOK_URL as string || '',
  ga4Id:      import.meta.env.PUBLIC_GA4_ID as string || '',
} as const;

// Vaillant confirmed via heat pump install photo. Others still to confirm with Nathan.
export const BOILER_BRANDS = [
  'Worcester Bosch',
  'Vaillant',       // ✅ Confirmed — arotherm plus heat pump installed
  'Main',           // ✅ Confirmed — combi boiler installed
  'Ideal',
  'Baxi',
  'Glow-worm',
] as const;

export const AREAS = [
  'Merthyr Tydfil',
  'Dowlais',
  'Aberdare',
  'Tredegar',
  'Troedyrhiw',
  'Aberfan',
  'Cyfarthfa',
  'Abercynon',
  'Mountain Ash',
  'Pontypridd',
  'Rhymney',
  'Bargoed',
  'Caerphilly',
] as const;
