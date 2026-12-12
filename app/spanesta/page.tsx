import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Spanesta — Luxury Nature Villas in Bacharam | Sri Jagathswapna',
  description: '222 luxury 3 BHK villas with private swimming pools across 21 acres in Bacharam, East Hyderabad.',
};

const P = '/projects/spanesta';

const facts: [string, string][] = [
  ['Location', 'Bacharam, East Hyderabad'],
  ['Project Type', 'Individual Villas'],
  ['Layout Area', '21 Acres'],
  ['Total Villas', '222'],
  ['Configuration', '3 BHK'],
  ['Villa Area', '2,300 sq. ft.'],
];

const siteAmenities = [
  'Parking spaces', 'Cricket nets', 'Kids play area', 'Tennis court', 'Jogging track', 'Outdoor gym',
  'Nature garden with Buddha view', 'Cycling track', 'Supermarket', 'Photoshoot frames',
];

const clubAmenities = [
  'Indoor gym and yoga', 'Mini theatre (50 seats)', 'Cafeteria', 'Mini restaurant / dine space',
  '180-seat banquet hall', 'Stay rooms', 'Child and adult indoor play area', 'Mini spa',
  'Rooftop adult and kids pool', 'Rooftop bar counter', 'Rooftop barbecue decks',
];

const villa: [string, string][] = [
  ['Total Area', '2,300 sq. ft.'],
  ['Bedrooms', '3'],
  ['Bathrooms', '3'],
  ['Balcony', 'Yes'],
  ['Swimming Pool', 'Private, with every villa*'],
];

const neighbourhood = [
  'International schools and colleges', 'Medical hospitals', 'Uppal Metro railway station',
  'Pocharam IT SEZ and shopping malls', 'Shamshabad Airport', 'Outer Ring Road',
];

const gallery = [
  ['elevation.jpg', 'Villa elevation'],
  ['building.jpg', 'Villa exterior'],
  ['street-view.jpg', 'Street view'],
  ['club-house.jpg', 'Clubhouse'],
  ['play-area.jpg', 'Play area'],
  ['ground.jpg', 'Grounds'],
  ['buddha.jpg', 'Buddha garden'],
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

export default function SpanestaPage() {
  return (
    <main className="bg-paper text-ink">
      <header className="fixed inset-x-0 top-0 z-50 flex items-center justify-between bg-ink/70 px-5 py-4 text-ivory backdrop-blur-md sm:px-10">
        <Link href="/#projects" className="text-sm font-semibold uppercase tracking-[0.16em]">← All Projects</Link>
        <a href="tel:+918334833833" className="text-sm text-brass">+91 83348 33833</a>
      </header>

      <section className="relative flex min-h-[88svh] items-end bg-ink text-ivory">
        <Image src={`${P}/hero.jpg`} alt="Spanesta villas" fill priority sizes="100vw" className="object-cover opacity-60" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-16 pt-32 sm:px-10">
          <span className="eyebrow eyebrow-light">On-going · Villas</span>
          <h1 className="mt-5 font-display text-[clamp(3rem,8vw,6.5rem)] font-light leading-none">Spanesta</h1>
          <p className="mt-4 max-w-2xl text-lg text-ivory/80">The Luxury Nature Villas for Smart Living Generation — a luxury villa lifestyle, close to nature yet modern.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/#contact" className="rounded-full bg-brass px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">Make an Enquiry</Link>
            <a href="https://jagathswapnahyd.com/assets/img/product-3/brochure.pdf" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em]">Download Brochure</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <h2 className="font-display text-4xl font-light sm:text-5xl">Luxury 3 BHK Villas with <span className="italic text-brassdeep">Private Swimming Pools<sup className="text-[0.5em]">*</sup></span></h2>
        <p className="mt-6 max-w-3xl text-lg leading-relaxed text-ink/75">
          A 21 Acre Mega villa community in Bacharam, featuring 222 individual villas close to the Outer Ring Road and premier shopping malls. Each 3 BHK villa comes with a private swimming pool*, spacious interiors and about 40% greenery, with access to community amenities.
        </p>
        <dl className="mt-12 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line lg:grid-cols-3">
          {facts.map(([k, v]) => (
            <div key={k} className="bg-paper p-6">
              <dt className="text-[0.65rem] uppercase tracking-[0.2em] text-stone">{k}</dt>
              <dd className="mt-1.5 font-display text-2xl">{v}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-10 lg:grid-cols-[1fr_1.3fr] lg:items-center">
          <div>
            <span className="eyebrow">Villa</span>
            <h2 className="mt-4 font-display text-4xl font-light">Luxury Life Style with Private Swimming Pool<sup className="text-[0.5em]">*</sup></h2>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {villa.map(([k, v]) => (
                <div key={k} className="flex justify-between py-3.5">
                  <dt className="text-stone">{k}</dt>
                  <dd className="font-medium">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
            <Image src={`${P}/plan.png`} alt="Spanesta villa floor plan" fill sizes="(min-width:1024px) 55vw, 100vw" className="object-contain p-2" />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <span className="eyebrow">Amenities</span>
        <h2 className="mt-4 font-display text-4xl font-light">Site Amenities</h2>
        <List items={siteAmenities} />
        <h2 className="mt-16 font-display text-4xl font-light">Club House</h2>
        <List items={clubAmenities} />
      </section>

      <section className="bg-night py-20 text-ivory">
        <div className="mx-auto max-w-6xl px-5 sm:px-10">
          <span className="eyebrow eyebrow-light">Gallery</span>
          <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
            {gallery.map(([f, alt]) => (
              <div key={f} className="relative aspect-[4/3] overflow-hidden rounded-xl">
                <Image src={`${P}/${f}`} alt={alt} fill sizes="(min-width:1024px) 33vw, 50vw" className="object-cover" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-20 sm:px-10">
        <span className="eyebrow">Neighbourhood</span>
        <h2 className="mt-4 font-display text-4xl font-light">Explore the Neighbourhood</h2>
        <List items={neighbourhood} />
        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 rounded-2xl bg-ink p-8 text-ivory sm:p-10">
          <div>
            <p className="font-display text-3xl font-light">Interested in Spanesta?</p>
            <p className="mt-2 text-ivory/70">Call +91 83348 33833 or send us an enquiry. Details are indicative — confirm with our sales team.</p>
          </div>
          <Link href="/#contact" className="rounded-full bg-brass px-7 py-4 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">Make an Enquiry</Link>
        </div>
      </section>
    </main>
  );
}
