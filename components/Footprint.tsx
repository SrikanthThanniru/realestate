'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { locations, projects, nearby, locationCards } from './data';

const pts = locations;
const embed = (lat: number, lng: number) => `https://www.google.com/maps?q=${lat},${lng}&z=14&hl=en&output=embed`;

export default function Footprint() {
  const [active, setActive] = useState(pts[0].name);
  const sel = pts.find((p) => p.name === active)!;

  return (
    <section id="footprint" className="grain relative overflow-hidden bg-ink px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="rounded-[2rem] border border-white/10 bg-night p-2 sm:p-3">
          <p className="flex items-center gap-2 px-3 pt-3 text-xs text-ivory/60 sm:px-4">
            <span aria-hidden className="text-brass">📍</span>
            Select a location below to view it on the map
          </p>
          <div className="flex flex-wrap gap-2 p-2 sm:p-3" role="tablist" aria-label="Project locations">
            {pts.map((p) => (
              <button
                key={p.name}
                role="tab"
                aria-selected={p.name === active}
                onClick={() => setActive(p.name)}
                className={`rounded-full px-4 py-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] transition-colors duration-300 ${
                  p.name === active ? 'bg-brass text-ink' : 'border border-white/15 text-ivory/70 hover:border-brass hover:text-ivory'
                }`}
              >
                {p.name}
              </button>
            ))}
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-ink sm:aspect-[16/11]">
            <iframe
              key={sel.name}
              title={`Map of ${sel.name}`}
              src={embed(sel.lat, sel.lng)}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0"
              allowFullScreen
            />
          </div>
          <div className="flex items-center justify-between gap-4 px-3 py-3 text-xs text-ivory/55">
            <span>
              Showing <b className="font-semibold text-ivory">{sel.name}</b> · {sel.projectNames.length} project{sel.projectNames.length > 1 ? 's' : ''}
            </span>
            <a href={sel.mapsUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-brass">
              Open in Google Maps ↗
            </a>
          </div>
        </div>

        <div>
          <span className="eyebrow eyebrow-light">Find Us Across Hyderabad</span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
            Explore Our Project <span className="italic text-brass">Locations in Hyderabad</span>
          </h2>
          <p className="mt-6 leading-relaxed text-ivory/65">
            Location is an important part of choosing a property. Access to roads, schools, hospitals and workplaces can make a difference to everyday convenience.
          </p>
          <p className="mt-3 leading-relaxed text-ivory/65">
            Sri Jagathswapna has residential developments in Bacharam, Aushapur, Bandaraviryala and Peerzadiguda.
          </p>

          <AnimatePresence mode="wait">
            <motion.div
              key={sel.name}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35 }}
              className="mt-8 rounded-2xl border border-white/10 bg-white/[0.04] p-6"
            >
              <h3 className="font-display text-3xl font-light">{sel.name}</h3>
              <ul className="mt-4 space-y-2">
                {sel.projectNames.map((n) => {
                  const pr = projects.find((p) => p.name === n);
                  return (
                    <li key={n} className="flex items-center justify-between border-b border-white/10 pb-2 text-sm">
                      <span>{n}</span>
                      <span className="text-brass">{pr?.status}</span>
                    </li>
                  );
                })}
              </ul>
              <a href={sel.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-semibold text-brass">
                Get directions →
              </a>
            </motion.div>
          </AnimatePresence>

          <div className="mt-8 grid grid-cols-3 gap-3">
            {nearby.map((n) => (
              <div key={n.name} className="rounded-xl border border-white/10 p-3">
                <p className="font-display text-xl text-brass">{n.time}</p>
                <p className="mt-1 text-[0.7rem] leading-snug text-ivory/60">{n.name}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mx-auto mt-20 grid max-w-[1300px] gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {locationCards.map((c) => (
          <div key={c.name} className="flex flex-col rounded-2xl border border-white/10 bg-white/[0.04] p-6">
            <h3 className="font-display text-2xl font-light">{c.name}</h3>
            <p className="mt-3 flex-1 text-sm leading-relaxed text-ivory/65">{c.d}</p>
            <a href={c.href} className="mt-5 text-sm font-semibold text-brass">{c.cta} →</a>
          </div>
        ))}
      </div>
    </section>
  );
}
