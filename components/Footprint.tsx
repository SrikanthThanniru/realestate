'use client';

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { locations, projects, nearby, locationCards } from './data';

const pts = locations;

// Clickable hotspots over /home/locations-map.jpg (1600×903). x/y/w/h are
// percentages of the image and cover each pin plus its label.
const mapPins = [
  { name: 'Habsiguda Corporate Office', url: 'https://maps.app.goo.gl/kTVKXpLwgFAre2nw6', x: 0, y: 12.2, w: 29.4, h: 73.1 },
  { name: 'Sparkle Castle, Aushapur', url: 'https://maps.app.goo.gl/KdrRE45qsjrXwtgh7', x: 34.1, y: 31.6, w: 10.8, h: 23.4 },
  { name: 'Spanzilla, Parvathipur', url: 'https://maps.app.goo.gl/Yddk9KBHGAfVpEFN9', x: 56.25, y: 25.7, w: 7.9, h: 20.1 },
  { name: 'Spanesta, Bacharam', url: 'https://maps.app.goo.gl/AwgBX9daiCuAMtT97', x: 45.5, y: 55.1, w: 10.75, h: 30.8 },
  { name: 'Sparkle Inara, Aushapur', url: 'https://maps.app.goo.gl/KdrRE45qsjrXwtgh7', x: 70, y: 46.3, w: 10.75, h: 27.2 },
  { name: 'Haven, Aushapur', url: 'https://maps.app.goo.gl/on1KRkMLBSVaF9eX6', x: 89.9, y: 37.2, w: 9.35, h: 25.9 },
];

export default function Footprint() {
  const [active, setActive] = useState(pts[0].name);
  const sel = pts.find((p) => p.name === active)!;

  return (
    <section id="footprint" className="grain relative overflow-hidden bg-ink px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto grid max-w-[1300px] gap-14 lg:grid-cols-[1.35fr_1fr] lg:items-center">
        <div className="rounded-[2rem] border border-white/10 bg-night p-2 sm:p-3">
          <p className="flex items-center gap-2 px-3 pt-3 text-xs text-ivory/60 sm:px-4">
            <span aria-hidden className="text-brass">📍</span>
            Tap a pin on the map to get directions in Google Maps
          </p>
          <div className="p-2 sm:p-3">
            <div className="relative aspect-[1600/903] w-full overflow-hidden rounded-[1.5rem] bg-ink">
              <Image
                src="/home/locations-map.jpg"
                alt="Sri Jagathswapna project locations across Hyderabad: Habsiguda corporate office, Sparkle Castle, Spanzilla, Spanesta, Sparkle Inara and Haven"
                fill
                sizes="(min-width: 1024px) 720px, 100vw"
                className="object-contain"
              />
              {mapPins.map((pin) => (
                <a
                  key={pin.name}
                  href={pin.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Get directions to ${pin.name} in Google Maps`}
                  title={`Navigate to ${pin.name}`}
                  style={{ left: `${pin.x}%`, top: `${pin.y}%`, width: `${pin.w}%`, height: `${pin.h}%` }}
                  className="group absolute rounded-2xl outline-none transition duration-300 hover:bg-white/10 hover:ring-2 hover:ring-brass/80 focus-visible:bg-white/10 focus-visible:ring-2 focus-visible:ring-brass"
                >
                  <span className="pointer-events-none absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ink/90 px-3 py-1 text-[0.65rem] font-semibold tracking-wide text-brass opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                    Navigate ↗
                  </span>
                </a>
              ))}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 px-2 pb-2 sm:px-3 sm:pb-3" role="tablist" aria-label="Project locations">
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
