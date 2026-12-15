import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import PlanViewer from './PlanViewer';

export const metadata: Metadata = {
  title: 'Sparkle Haven — 4 BHK Triplex Villas in Aushapur | Sri Jagathswapna',
  description: '76 east- and west-facing 4 BHK triplex villas with home theatre in a gated community in Aushapur, East Hyderabad.',
};

const P = '/projects/sparkle-haven';

const facts: [string, string][] = [
  ['Location', 'Aushapur, Ghatkesar, East Hyderabad'],
  ['Villas', '76'],
  ['Configuration', '4 BHK + Home Theatre'],
  ['Villa Type', 'Triplex · East & West facing'],
  ['Plot Size', '200–237 sq. yds.'],
  ['Built-up Area', '2,760–4,261 sq. ft.'],
  ['Internal Roads', '30 ft. and 40 ft.'],
  ['Community', 'RERA & HMDA Approved Gated Community'],
];

const outdoor: [string, string, string][] = [
  ['Kala Vedika', '550 sq. yds.', 'kala-vedika'],
  ['Jump Joy Zone', '645 sq. yds.', 'jump-joy-zone'],
  ['Oxygen Fitness Zone', '300 sq. yds.', 'oxygen-fitness-zone'],
  ['Nirvana Garden', '1,100 sq. yds.', 'nirvana-garden'],
  ['Court Side Harmony', '900 sq. yds.', 'court-side-harmony'],
];

const clubhouse = [
  'Swimming pool', 'Banquet hall and multipurpose hall', 'Gym', 'Play area', 'Reception lounge',
  'Yoga and Zumba space', 'Indoor games for children and adults', 'Guest rooms',
];

const infra = [
  'Wide internal roads with planted avenues', '5-ft. tiled footpaths', 'Street lighting', 'Underground electrical infrastructure',
  'Entrance arch and compound wall', 'Centralised sewage collection and management', 'Separate underground drainage',
  'Separate potable and domestic water pipelines', 'Saucer drains and rainwater harvesting pits', 'Power backup for common amenities and street lighting',
];

const specs: [string, string][] = [
  ['Structure', 'RCC framed structure to BIS specifications; Karimnagar clay-brick masonry; Fe 500 TMT bars.'],
  ['Doors & Windows', 'Teakwood main entrance frame with veneer door and central lock; teakwood internal frames with skin shutters; three-track uPVC windows with MS safety grills.'],
  ['Flooring', 'Double-charge vitrified tiles in rooms; anti-skid ceramic in toilets and balconies; granite with stainless-steel railing for corridors and staircase.'],
  ['Walls & Paint', 'Sponge-finish plaster, smooth putty inside; Asian Premium internal and Asian ACE external paint; putty and texture on front elevation.'],
  ['Kitchen', 'Black-granite platform, steel sink, ceramic dado to about 4 ft., branded taps.'],
  ['Bathrooms', 'Wall-hung WC and wash basin, chrome fittings with concealed diverter and health faucet; waterproofing for toilets, balconies, sit-outs and terraces.'],
  ['Plumbing & Electrical', 'CPVC and PVC pipes; concealed PVC conduits with copper wiring; two-way switch provision in bedrooms.'],
];

const nearby: [string, string][] = [
  ['Aurora College', '1 min'], ['Anurag College of Engineering', '1 min'], ['ORR Exit 9, Ghatkesar', '5 min'],
  ['AIIMS Bibinagar', '5 min'], ['Rockwoods International School', '5 min'], ['Delhi Public School', '5 min'],
  ['Birla Open Minds International School', '8 min'], ['Singapore Township', '10 min'], ['MJR Square Mall & Multiplex', '10 min'],
  ['Raheja IT Park', '10 min'], ['Infosys IT Corridor, Pocharam', '12 min'], ['SPR International School', '12 min'],
  ['Cherlapally Satellite Railway Terminal', '18 min'], ['Swarnagiri Temple', '20 min'], ['Uppal Metro Station', '20 min'],
  ['Genpact IT Park, Uppal', '20 min'], ['Rajiv Gandhi International Cricket Stadium', '20 min'],
  ['Rajiv Gandhi International Airport, Shamshabad', '45 min'],
];

const why = [
  '100% documented payment',
  'Pay 25% upfront; bank loan for the remaining 75% for eligible buyers',
  'EMIs paid for the first 24 months under the proposed offer',
  'Debt-free initial investment during the first 2 years',
];

function List({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 grid gap-x-8 gap-y-3 sm:grid-cols-2">
      {items.map((a) => (
        <li key={a} className="flex gap-3 border-b border-line pb-3 text-ink/80">
          <span className="text-brassdeep">◆</span>
          {a}
        </li>
      ))}
    </ul>
  );
}

export default function SparkleHavenPage() {
  return (
    <main className="bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-ink/70 px-5 py-4 text-ivory backdrop-blur-md sm:px-10">
        <Link href="/#projects" className="text-sm font-semibold uppercase tracking-[0.16em]">← All Projects</Link>
        <a href="tel:+918334833833" className="text-sm text-brass">+91 83348 33833</a>
      </header>

      <section className="relative flex min-h-[88svh] items-end bg-ink text-ivory">
        <Image src={`${P}/hero-day.jpg`} alt="Sparkle Haven villas" fill priority sizes="100vw" className="object-cover object-[center_60%] opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-10">
          <span className="eyebrow eyebrow-light">76 Villas · Aushapur, Ghatkesar · 4 BHK Triplex</span>
          <h1 className="mt-5 font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none">Sparkle Haven</h1>
          <p className="mt-4 max-w-2xl text-lg text-ivory/80">4 BHK Triplex Villas in Aushapur, East Hyderabad.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="rounded-full bg-brass px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">Book a Site Visit</Link>
            <a href="https://www.google.com/maps/search/?api=1&query=Aushapur%2C%20Ghatkesar%2C%20Telangana" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em]">Directions</a>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 sm:px-10 lg:grid-cols-[1.1fr_1fr] lg:items-center">
        <div>
          <span className="eyebrow">Introducing Sparkle Haven</span>
          <h2 className="mt-4 font-display text-4xl font-light sm:text-5xl">A gated villa community built for <span className="italic text-brassdeep">family living</span></h2>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">
            76 spacious 4 BHK triplex villas facing Warangal Highway 163, with east- and west-facing options, a ground, first and second floor layout and a home theatre space in every villa. Five planned outdoor spaces and a clubhouse with a pool, gym, banquet hall and play area complete the community.
          </p>
        </div>
        <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
          <Image src={`${P}/introduction.webp`} alt="Sparkle Haven community" fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20 sm:px-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-4">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-paper p-6">
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-stone">{k}</dt>
              <dd className="mt-1.5 font-display text-xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <span className="eyebrow">Floor Plans</span>
          <h2 className="mt-4 mb-8 font-display text-4xl font-light">4 BHK Triplex + Home Theatre</h2>
          <PlanViewer />
          <p className="mt-4 text-sm text-stone">Plot 200–237 sq. yds. · Built-up 2,760–4,261 sq. ft. Confirm measurements for your chosen villa with our team.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <span className="eyebrow">Lifestyle</span>
        <h2 className="mt-4 font-display text-4xl font-light">Five Outdoor Spaces</h2>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {outdoor.map(([n, a, img]) => (
            <figure key={n} className="overflow-hidden rounded-2xl border border-line">
              <div className="relative aspect-[4/3]">
                <Image src={`${P}/${img}.webp`} alt={n} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
              </div>
              <figcaption className="flex items-baseline justify-between p-4">
                <span className="font-display text-xl">{n}</span>
                <span className="text-sm text-stone">approx. {a}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <span className="eyebrow">Amenities</span>
          <h2 className="mt-4 font-display text-4xl font-light">Clubhouse</h2>
          <List items={clubhouse} />
          <h2 className="mt-16 font-display text-4xl font-light">Community Infrastructure</h2>
          <List items={infra} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <span className="eyebrow">Specifications</span>
        <h2 className="mt-4 font-display text-4xl font-light">Villa Specifications</h2>
        <dl className="mt-8 divide-y divide-line border-y border-line">
          {specs.map(([k, v]) => (
            <div key={k} className="grid gap-1 py-4 sm:grid-cols-[14rem_1fr]">
              <dt className="font-medium">{k}</dt>
              <dd className="text-ink/75">{v}</dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-sm text-stone">Materials and makes are subject to the final agreement and approved specification.</p>
      </section>

      <section className="bg-night py-20 text-ivory">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <span className="eyebrow eyebrow-light">Location</span>
          <h2 className="mt-4 font-display text-4xl font-light">What&apos;s Nearby</h2>
          <ul className="mt-8 grid gap-x-10 sm:grid-cols-2">
            {nearby.map(([n, t]) => (
              <li key={n} className="flex justify-between gap-4 border-b border-white/15 py-3">
                <span className="text-ivory/85">{n}</span>
                <span className="shrink-0 text-brass">{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-ivory/50">Indicative drive times; they vary with traffic.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <span className="eyebrow">Why Invest</span>
        <List items={why} />
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-ink p-8 text-ivory sm:p-10">
          <div>
            <p className="font-display text-3xl font-light">Interested in Sparkle Haven?</p>
            <p className="mt-2 text-ivory/70">Call +91 83348 33833 or enquire about availability for East and West facing villas.</p>
          </div>
          <Link href="/#contact" className="rounded-full bg-brass px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">Enquire Now</Link>
        </div>
      </section>
    </main>
  );
}
