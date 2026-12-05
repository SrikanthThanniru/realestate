// Real, verified counters (Sri Jagathswapna Realtors, jagathswapnahyd.com)
export const stats = [
  { value: 10, suffix: '+', label: 'Years of experience' },
  { value: 20, suffix: '+', label: 'Total projects' },
  { value: 3000, suffix: '+', label: 'Units delivered' },
  { value: 600, suffix: '+', label: 'Total constructions' },
];

export type ProjectStatus = 'Completed' | 'On-going' | 'Upcoming';
export type ProjectCategory = 'Villas' | 'Open Plots';

export const projects: {
  name: string;
  location: string;
  status: ProjectStatus;
  category: ProjectCategory;
  year?: string;
  priceFrom?: string;
  priceNow?: string;
}[] = [
  { name: 'Sparkle Castle', location: 'Aushapur', status: 'Completed', category: 'Villas', year: '2017', priceFrom: '₹3,800/sft', priceNow: '₹7,000/sft' },
  { name: 'Spanzilla', location: 'Peerzadiguda', status: 'Completed', category: 'Villas', year: '2019', priceFrom: '₹4,000/sft', priceNow: '₹9,500/sft' },
  { name: 'Sparkle Inara', location: 'Aushapur', status: 'Completed', category: 'Villas', year: '2021', priceFrom: '₹4,450/sft', priceNow: '₹7,000/sft' },
  { name: 'Sparrows Flivora', location: 'Bandaraviryala', status: 'Completed', category: 'Villas', year: '2021', priceFrom: '₹15,500/sft', priceNow: '₹22,000/sft' },
  { name: 'Spalena', location: 'Bandaraviryala', status: 'Completed', category: 'Villas', year: '2023', priceFrom: '₹16,500/sft', priceNow: '₹22,000/sft' },
  { name: 'Spanesta', location: 'Bacharam', status: 'On-going', category: 'Villas', priceNow: '₹7,099/sft' },
  { name: 'Spalena WavOn', location: 'Bandaraviryala', status: 'On-going', category: 'Villas', priceFrom: '₹18,500/sft', priceNow: '₹22,000/sft' },
  { name: 'Sparkle Haven', location: 'Aushapur', status: 'Upcoming', category: 'Villas' },
  { name: 'Sparrows Vipasa', location: 'Aushapur', status: 'Upcoming', category: 'Villas' },
];

// Real project locations (coordinates geocoded from OpenStreetMap; Aushapur
// uses the exact pin from jagathswapnahyd.com's own site-location link).
export const locations: {
  name: string;
  lat: number;
  lng: number;
  mapsUrl: string; // real "get directions" link
  projectNames: string[];
}[] = [
  {
    name: 'Aushapur',
    lat: 17.4628892,
    lng: 78.7403165,
    mapsUrl: 'https://www.google.com/maps?q=17.4628892,78.7403165&z=17&hl=en',
    projectNames: ['Sparkle Castle', 'Sparkle Inara', 'Sparkle Haven', 'Sparrows Vipasa'],
  },
  {
    name: 'Peerzadiguda',
    lat: 17.4032245,
    lng: 78.5837162,
    mapsUrl: 'https://maps.app.goo.gl/KcqkzDmsZXyWX22n7',
    projectNames: ['Spanzilla'],
  },
  {
    name: 'Bacharam',
    lat: 17.3940741,
    lng: 78.6899614,
    mapsUrl: 'https://maps.app.goo.gl/AwgBX9daiCuAMtT97',
    projectNames: ['Spanesta'],
  },
  {
    name: 'Bandaraviryala',
    lat: 17.3896517,
    lng: 78.7191314,
    mapsUrl: 'https://maps.app.goo.gl/167GiJqZP6ir9hEK8',
    projectNames: ['Sparrows Flivora', 'Spalena', 'Spalena WavOn'],
  },
];

// Real office network relevant to the Hyderabad locations we build in
export const nearby = [
  { name: 'Ghatkesar / ORR', time: '10 min' },
  { name: 'Uppal', time: '15 min' },
  { name: 'Secunderabad', time: '30 min' },
  { name: 'Kompally', time: '40 min' },
  { name: 'Hitec City', time: '50 min' },
  { name: 'RGI Airport', time: '75 min' },
];

export const contact = {
  companyLong: 'Sri Jagathswapna Realtors Pvt. Ltd.',
  tagline: 'Building Dreams, Creating Legacies',
  subTagline: 'A decade of real estate excellence in Hyderabad.',
  address: 'Street No. 1, Kakateeya Nagar, Habsiguda, Hyderabad, Telangana 500007',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Street No. 1, Kakateeya Nagar, Habsiguda, Hyderabad, Telangana 500007'),
  phone: '+91 83348 33833',
  whatsapp: '918334833833',
  email: 'info@jagathswapnahyd.com',
};

// ---- v2 additions -------------------------------------------------------

export const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Amenities', href: '#amenities' },
  { label: 'Payment', href: '#payment' },
  { label: 'Locations', href: '#footprint' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'FAQ', href: '#faq' },
];

// ---- Homepage copy (from "Homepage Content" document) --------------------
export const featuredDetails = [
  {
    name: 'Spanesta',
    tagline: 'Luxury 3 BHK Villas with Private Swimming Pools in Bacharam',
    summary:
      'A 21-acre villa community in Bacharam, featuring 222 individual villas. Each 3 BHK villa comes with a private swimming pool, spacious interiors and access to community amenities.',
    specs: [
      ['Location', 'Bacharam, East Hyderabad'],
      ['Project Area', '21 Acres'],
      ['Total Villas', '222'],
      ['Configuration', '3 BHK · 2,800 sq. ft.'],
      ['Private Pool', 'Every Villa'],
    ] as [string, string][],
    amenities:
      'Clubhouse, swimming pools, tennis court, cricket nets, children’s play area, jogging track, cycling track, indoor and outdoor gyms, yoga facilities, mini theatre and banquet hall.',
    cta: 'Explore Spanesta',
  },
  {
    name: 'Sparkle Haven',
    tagline: '4 BHK Triplex Villas in Aushapur, Hyderabad',
    summary:
      'A gated villa community in Aushapur, offering spacious 4 BHK triplex villas with home theatres. With east- and west-facing options, landscaped gardens and dedicated recreational spaces.',
    specs: [
      ['Location', 'Aushapur, East Hyderabad'],
      ['Project Type', 'Gated Villa Community'],
      ['Configuration', '4 BHK + Home Theatre'],
      ['Villa Type', 'Triplex · East & West'],
      ['Internal Roads', '30 ft. and 40 ft.'],
    ] as [string, string][],
    amenities:
      'Swimming pool, clubhouse, gym, banquet hall, indoor games, yoga and Zumba spaces, children’s play area, landscaped gardens and outdoor fitness zones.',
    lifestyle: [
      ['Kala Vedika', '550 sq. yds.'],
      ['Jump Joy Zone', '645 sq. yds.'],
      ['Oxygen Fitness Zone', '300 sq. yds.'],
      ['Nirvana Garden', '1,100 sq. yds.'],
      ['Court Side Harmony', '900 sq. yds.'],
    ] as [string, string][],
    cta: 'Explore Sparkle Haven',
  },
  {
    name: 'Spalena WavOn',
    tagline: 'Residential Plots in Bandaraviryala',
    summary:
      'A residential plotted development spread across 22 acres in Bandaraviryala Village. It offers individual plots for buyers who want the flexibility to plan and build a home according to their preferences.',
    specs: [
      ['Location', 'Bandaraviryala Village'],
      ['Project Type', 'Residential Plots'],
      ['Layout Area', '22 Acres'],
    ] as [string, string][],
    cta: 'Explore Spalena WavOn',
  },
];

export const differentiators = [
  { t: 'Practical Home Designs', d: 'Layouts and interiors are planned to make the best use of available space, with room for everyday activities and family privacy.', img: '/projects/sparkle-inara/villas.jpg' },
  { t: 'Open and Green Spaces', d: 'Landscaped gardens and outdoor areas that provide space to relax, walk and spend time outdoors.', img: '/projects/sparrows/site.jpg' },
  { t: 'Amenities for Everyday Living', d: 'Selected projects offer swimming pools, clubhouses, fitness facilities and recreational spaces within the community.', img: '/projects/spalena/entrance.jpg' },
  { t: 'Focus on Construction Quality', d: 'Attention to structural planning, material selection and construction standards throughout the development process.', img: '/projects/sparkle-inara/gate.jpg' },
  { t: 'Convenient Project Locations', d: 'Residential developments with access to important roads, schools, healthcare facilities, employment hubs and daily essentials.', img: '/projects/sparrows-flivora/site.jpg' },
  { t: 'Support Throughout Your Buying Journey', d: 'Our team assists prospective homeowners with project information, property details and the next steps involved in purchasing a home.', img: '/projects/spalena/layout.jpg' },
];

export const lifestyle = [
  { t: 'Swimming Pools and Outdoor Spaces', d: 'Enjoy swimming pools, landscaped gardens and outdoor seating areas within selected residential communities.' },
  { t: 'Fitness and Recreation', d: 'Stay active with gym facilities, yoga spaces, outdoor fitness zones and walking or cycling tracks, depending on the project.' },
  { t: 'Play Areas for Children', d: 'Dedicated playgrounds and indoor recreational facilities give children space to play and interact with other residents.' },
  { t: 'Clubhouse and Community Spaces', d: 'Clubhouses, banquet halls and multipurpose spaces provide facilities for gatherings, celebrations and community activities.' },
];

export const paymentBenefits = [
  { big: '100%', t: 'Transparent Transactions', d: 'Documented payment channels for clear and transparent property transactions.' },
  { big: '25%', t: 'Down Payment', d: 'An initial payment option to help eligible buyers plan their purchase.' },
  { big: '75%', t: 'Bank Loan', pre: 'Up to', d: 'Home loan financing options subject to lender approval and buyer eligibility.' },
  { big: '18', t: 'Months EMI Paid by Builder', d: 'Eligible bookings may qualify for builder-supported EMI payments for 18 months under the applicable offer.' },
];

export const locationCards = [
  { name: 'Bacharam', d: 'Spanesta is located in Bacharam, East Hyderabad. The area offers connectivity to the Outer Ring Road and access to educational institutions, healthcare facilities and employment centres.', cta: 'View Spanesta', href: '#projects' },
  { name: 'Aushapur', d: 'Aushapur is home to Sparkle Haven and several earlier Sri Jagathswapna developments. The location provides connectivity towards Ghatkesar, Pocharam and the Outer Ring Road.', cta: 'View Sparkle Haven', href: '#projects' },
  { name: 'Bandaraviryala', d: 'Bandaraviryala offers residential plotted developments, including Spalena WavOn. It is an option for buyers looking for land to build a home according to their requirements.', cta: 'View Residential Plots', href: '#projects' },
  { name: 'Peerzadiguda', d: 'Sri Jagathswapna’s completed villa development, Spanzilla, is located in Peerzadiguda.', cta: 'View Completed Projects', href: '#completed' },
];

export const completedProjects = [
  { name: 'Sparkle Castle', location: 'Aushapur, Hyderabad', year: '2017', type: 'Villas' },
  { name: 'Spanzilla', location: 'Peerzadiguda, Hyderabad', year: '2019', type: 'Villas' },
  { name: 'Sparkle Inara', location: 'Aushapur, Hyderabad', year: '2021', type: 'Villas' },
];

export type EarlierProject = {
  name: string; location: string; layoutYear: number; year: string;
  startPrice: number; currentPrice: number; map: string; lp: string; acres: number | null;
};

export const earlierPlotted: EarlierProject[] = [
  { name: 'Sparkle County', location: 'Aushapur', layoutYear: 2014, year: '2015', startPrice: 3200, currentPrice: 15500, map: 'https://maps.app.goo.gl/AFm9Q4vgpmo21tVF6', lp: '04/LO/Plg/HMDA/2013', acres: 18 },
  { name: 'Sparkle Abode', location: 'Aushapur', layoutYear: 2014, year: '2016', startPrice: 4000, currentPrice: 15500, map: 'https://maps.app.goo.gl/PTwFZpF1KeEJyyxC7', lp: '02/LO/Plg/HMDA/2014', acres: 26 },
  { name: 'Sparkle Meadows', location: 'Aushapur', layoutYear: 2016, year: '2017', startPrice: 5000, currentPrice: 15500, map: 'https://maps.app.goo.gl/TGLzgDF6dRixZMyH9', lp: '23/LO/Plg/HMDA/2016', acres: 42 },
  { name: 'Sparkle Abode Extension', location: 'Aushapur', layoutYear: 2016, year: '2017', startPrice: 4200, currentPrice: 15500, map: 'https://maps.app.goo.gl/sKYpXP3ZndEQi74o6', lp: '300594/LO/Plg/HMDA/2016', acres: 6 },
  { name: 'Sparkle Ipsum', location: 'Aushapur', layoutYear: 2016, year: '2017', startPrice: 5000, currentPrice: 15500, map: 'https://maps.app.goo.gl/zDjj49k88AwduMcX8', lp: '000016/LO/Plg/HMDA/2017', acres: 13 },
  { name: 'Sparkle Capitaro', location: 'Aushapur', layoutYear: 2018, year: '2020', startPrice: 6200, currentPrice: 15500, map: 'https://maps.app.goo.gl/Xo3BQTMivaT4ePpY6', lp: '000139/LO/Plg/HMDA/2018', acres: 60 },
  { name: 'Sparkle Capitaro Extension', location: 'Aushapur', layoutYear: 2019, year: '2020', startPrice: 6200, currentPrice: 15500, map: 'https://maps.app.goo.gl/uYTEjsbZsLH3ZyeV8', lp: '000206/LO/Plg/HMDA/2019', acres: 4 },
  { name: 'Sparkle Zion', location: 'Aushapur', layoutYear: 2019, year: '2020', startPrice: 9666, currentPrice: 15500, map: 'https://maps.app.goo.gl/TGLzgDF6dRixZMyH9', lp: '000093/LO/Plg/HMDA/2019', acres: 12 },
  { name: 'Sparkle Nestila', location: 'Aushapur', layoutYear: 2020, year: '2022', startPrice: 11000, currentPrice: 15500, map: 'https://maps.app.goo.gl/TXuWDUWdpMnQfLNt8', lp: '000097/LO/Plg/HMDA/2020', acres: 6 },
  { name: 'Space Valley Canaan', location: 'Bibinagar', layoutYear: 2017, year: '2019', startPrice: 5500, currentPrice: 10000, map: 'https://maps.app.goo.gl/UUXziS9UJjG2FYrf6', lp: '000029/LO/Plg/HMDA/2017', acres: 10 },
  { name: 'Sparrows', location: 'Bandaraviryala', layoutYear: 2018, year: '2020', startPrice: 14500, currentPrice: 22000, map: 'https://maps.app.goo.gl/KMrfVizQeRDt3c3r8', lp: '32/LO/Plg/HMDA/2018', acres: 29 },
  { name: 'Sparrows Flivora', location: 'Bandaraviryala', layoutYear: 2019, year: '2021', startPrice: 15500, currentPrice: 22000, map: 'https://maps.app.goo.gl/tphM97iVYAgkdQxW7', lp: '000292/LO/Plg/HMDA/2019', acres: 16 },
  { name: 'Spalena', location: 'Bandaraviryala', layoutYear: 2021, year: '2023', startPrice: 16500, currentPrice: 22000, map: 'https://maps.app.goo.gl/167GiJqZP6ir9hEK8', lp: '000072/LO/Plg/HMDA/2021', acres: 46 },
  { name: 'Spalena WavOn', location: 'Bandaraviryala', layoutYear: 2021, year: 'On-Going', startPrice: 18500, currentPrice: 22000, map: 'https://maps.app.goo.gl/167GiJqZP6ir9hEK8', lp: '', acres: null },
];

// ---- Project media (supplied by the client; nothing here is a placeholder) ----
export const projectLogos: Record<string, string> = {
  Spanesta: '/logos/spanesta.png',
  'Sparkle Haven': '/logos/sparkle-haven.png',
  'Spalena WavOn': '/logos/spalena-wavon.png',
  Spalena: '/logos/spalena.png',
  Spanzilla: '/logos/spanzilla.png',
  'Sparkle Castle': '/logos/sparkle-castle.png',
  'Sparkle Inara': '/logos/sparkle-inara.png',
  'Sparrows Flivora': '/logos/sparrows-flivora.png',
  'Sparrows Vipasa': '/logos/sparrows-vipasa.png',
  Sparrows: '/logos/sparrows.png',
  'Sparkle County': '/logos/sparkle-county.png',
  'Sparkle Abode': '/logos/sparkle-abode.png',
  'Sparkle Meadows': '/logos/sparkle-meadows.png',
  'Sparkle Ipsum': '/logos/sparkle-ipsum.png',
  'Sparkle Capitaro': '/logos/sparkle-capitaro.png',
  'Sparkle Zion': '/logos/sparkle-zion.png',
  'Sparkle Nestila': '/logos/sparkle-nestila.png',
  'Space Valley Canaan': '/logos/space-valley-canaan.png',
};

export const projectPhotos: Record<string, string[]> = {
  'Sparkle Inara': ['/projects/sparkle-inara/villas.jpg', '/projects/sparkle-inara/gate.jpg'],
  'Sparrows Flivora': ['/projects/sparrows-flivora/site.jpg'],
  Sparrows: ['/projects/sparrows/site.jpg'],
  Spalena: ['/projects/spalena/entrance.jpg'],
};

export const projectPlans: Record<string, string> = {
  Spalena: '/projects/spalena/layout.jpg',
  'Spalena WavOn': '/projects/spalena-wavon/layout.jpg',
  Sparrows: '/projects/sparrows/layout.jpg',
  'Sparrows Flivora': '/projects/sparrows-flivora/layout.jpg',
  'Sparkle Nestila': '/projects/sparkle-nestila/layout.jpg',
};

export type Media = { src: string; kind: 'photo' | 'plan' | 'logo' };
/** Real photos first, then the layout plan, then the logo. */
export const projectMedia = (name: string): Media[] => [
  ...(projectPhotos[name] ?? []).map((src) => ({ src, kind: 'photo' as const })),
  ...(projectPlans[name] ? [{ src: projectPlans[name], kind: 'plan' as const }] : []),
  ...(projectLogos[name] ? [{ src: projectLogos[name], kind: 'logo' as const }] : []),
];

export const galleryPhotos = [
  { src: '/projects/sparkle-inara/villas.jpg', name: 'Sparkle Inara', cap: 'Villa elevations' },
  { src: '/projects/sparrows-flivora/site.jpg', name: 'Sparrows Flivora', cap: 'Site view beside the ORR' },
  { src: '/projects/sparkle-inara/gate.jpg', name: 'Sparkle Inara', cap: 'Community entrance' },
  { src: '/projects/sparrows/site.jpg', name: 'Sparrows', cap: 'Development in progress' },
  { src: '/projects/spalena/entrance.jpg', name: 'Spalena', cap: 'Entrance arch' },
];

export const layoutPlans = [
  { name: 'Spalena', where: 'Bandaraviryala', src: '/projects/spalena/layout.jpg' },
  { name: 'Spalena WavOn', where: 'Bandaraviryala', src: '/projects/spalena-wavon/layout.jpg' },
  { name: 'Sparrows', where: 'Bandaraviryala', src: '/projects/sparrows/layout.jpg' },
  { name: 'Sparrows Flivora', where: 'Bandaraviryala', src: '/projects/sparrows-flivora/layout.jpg' },
  { name: 'Sparkle Nestila', where: 'Aushapur', src: '/projects/sparkle-nestila/layout.jpg' },
];
