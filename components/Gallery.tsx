'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { galleryPhotos, layoutPlans } from './data';

const spans = ['md:col-span-2 md:row-span-2', '', '', 'md:col-span-2', ''];

export default function Gallery() {
  return (
    <section id="gallery" className="bg-ink px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow eyebrow-light">Project Gallery</span>
        <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
          Take a Closer Look at <span className="italic text-brass">Our Projects</span>
        </h2>
        <div className="mt-6 grid gap-4 text-ivory/65 lg:grid-cols-2 lg:gap-12">
          <p className="leading-relaxed">See the homes, layouts and shared spaces that make up our residential developments.</p>
          <p className="leading-relaxed">
            Browse photographs of villa exteriors, interiors, landscaped areas and community amenities. You can also
            watch available project walkthroughs to understand the design and layout before planning a site visit.
          </p>
        </div>

        <div className="mt-14 grid auto-rows-[230px] gap-4 md:grid-cols-4">
          {galleryPhotos.map((s, i) => (
            <motion.figure
              key={s.src}
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.06 }}
              className={`group relative overflow-hidden rounded-2xl ${spans[i] ?? ''}`}
            >
              <Image src={s.src} alt={`${s.name} — ${s.cap}`} fill sizes="(min-width:768px) 50vw, 100vw" className="object-cover transition-transform duration-[1400ms] ease-smooth group-hover:scale-110" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <p className="text-[0.65rem] uppercase tracking-[0.2em] text-brass">{s.name}</p>
                <p className="mt-1 text-sm">{s.cap}</p>
              </figcaption>
            </motion.figure>
          ))}
        </div>

        <h3 className="mt-20 font-display text-3xl font-light">Layout Plans</h3>
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {layoutPlans.map((l) => (
            <a key={l.src} href={l.src} target="_blank" rel="noopener noreferrer" className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-white">
                <Image src={l.src} alt={`${l.name} layout plan`} fill sizes="(min-width:1024px) 25vw, (min-width:640px) 50vw, 100vw" className="object-contain transition-transform duration-700 ease-smooth group-hover:scale-105" />
              </div>
              <p className="mt-3 font-display text-xl font-light">{l.name}</p>
              <p className="text-xs text-ivory/50">{l.where} · View full plan ↗</p>
            </a>
          ))}
        </div>
        <p className="mt-8 text-xs text-ivory/40">Renders and layout plans are representative. Confirm details with our sales team.</p>
      </div>
    </section>
  );
}
