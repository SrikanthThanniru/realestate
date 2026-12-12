'use client';

import { useState } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'framer-motion';
import { projects, earlierPlotted, type ProjectStatus } from './data';
import ProjectVisual from './ProjectVisual';
import { useProjectModal } from './ProjectModal';

const tabs: ('All' | ProjectStatus)[] = ['All', 'On-going', 'Upcoming', 'Completed'];

const sft = (n: number) => '₹' + n.toLocaleString('en-IN') + '/sft';

type Row = {
  name: string;
  location: string;
  status: ProjectStatus;
  year?: string;
  priceFrom?: string;
  priceNow?: string;
  /** Has a detail modal (only projects in `projects` do). */
  openable: boolean;
  lp?: string;
  acres?: number | null;
  layoutYear?: number;
  map?: string;
};

// One list: the main projects, enriched with plotted-layout details where the
// names match, followed by the earlier plotted developments not already listed.
const rows: Row[] = [
  ...projects.map((p) => {
    const e = earlierPlotted.find((x) => x.name === p.name);
    return { ...p, openable: true, lp: e?.lp, acres: e?.acres, layoutYear: e?.layoutYear, map: e?.map };
  }),
  ...earlierPlotted
    .filter((e) => !projects.some((p) => p.name === e.name))
    .map((e) => ({
      name: e.name,
      location: e.location,
      status: (e.year === 'On-Going' ? 'On-going' : 'Completed') as ProjectStatus,
      year: e.year === 'On-Going' ? undefined : e.year,
      priceFrom: sft(e.startPrice),
      priceNow: sft(e.currentPrice),
      openable: false,
      lp: e.lp,
      acres: e.acres,
      layoutYear: e.layoutYear,
      map: e.map,
    })),
];

const details = (p: Row) =>
  [
    p.lp && `LP No. ${p.lp}`,
    p.acres && `${p.acres} acres`,
    p.layoutYear && `Layout approved ${p.layoutYear}`,
  ]
    .filter(Boolean)
    .join(' · ');

export default function PortfolioIndex() {
  const [tab, setTab] = useState<(typeof tabs)[number]>('All');
  const [hover, setHover] = useState<string | null>(null);
  const openProject = useProjectModal();

  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const sx = useSpring(mx, { stiffness: 220, damping: 26 });
  const sy = useSpring(my, { stiffness: 220, damping: 26 });

  const list = rows.filter((p) => tab === 'All' || p.status === tab);

  return (
    <section
      id="portfolio"
      className="bg-paper px-5 py-28 sm:px-8 lg:px-12 lg:py-36"
      onMouseMove={(e) => {
        mx.set(e.clientX + 28);
        my.set(e.clientY - 120);
      }}
    >
      <div className="mx-auto max-w-[1300px]">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">The complete portfolio</span>
            <h2 className="mt-5 font-display text-[clamp(2.2rem,5vw,4.2rem)] font-light leading-none">
              Every project, <span className="italic text-brassdeep">one index.</span>
            </h2>
            <p className="mt-4 text-sm text-stone">Villas and plotted developments · launch price → current price (2024), per sq. ft.</p>
          </div>
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter by status">
            {tabs.map((t) => (
              <button
                key={t}
                role="tab"
                aria-selected={tab === t}
                onClick={() => setTab(t)}
                className={`rounded-full border px-5 py-2.5 text-[0.7rem] font-semibold uppercase tracking-[0.16em] transition-colors duration-300 ${
                  tab === t ? 'border-ink bg-ink text-ivory' : 'border-line text-stone hover:border-ink hover:text-ink'
                }`}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        <ul className="mt-14 border-t border-ink">
          {list.map((p, i) => (
            <li
              key={p.name}
              onMouseEnter={() => setHover(p.name)}
              onMouseLeave={() => setHover(null)}
              {...(p.openable
                ? {
                    onClick: () => openProject(p.name),
                    onKeyDown: (e: React.KeyboardEvent) => e.key === 'Enter' && openProject(p.name),
                    role: 'button',
                    tabIndex: 0,
                    'data-cursor': true,
                    'data-label': 'Open',
                  }
                : {})}
              className={`group grid grid-cols-[2.5rem_1fr_auto] items-center gap-x-4 gap-y-1 border-b border-line py-6 transition-all duration-500 ease-smooth hover:bg-ivory hover:pl-4 sm:grid-cols-[3rem_1.4fr_1fr_1fr_auto] sm:gap-x-6 ${
                p.openable ? 'cursor-pointer' : ''
              }`}
            >
              <span className="text-xs tabular-nums text-stone">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3 className="font-display text-[clamp(1.4rem,3vw,2.4rem)] font-light transition-colors group-hover:text-brassdeep">
                  {p.name}
                </h3>
                {(details(p) || p.map) && (
                  <p className="mt-1 text-[0.72rem] text-stone">
                    {details(p)}
                    {p.map && (
                      <a
                        href={p.map}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className={`whitespace-nowrap font-semibold text-brassdeep hover:underline ${details(p) ? 'ml-3' : ''}`}
                      >
                        View Map ↗
                      </a>
                    )}
                  </p>
                )}
              </div>
              <span className="hidden text-sm text-stone sm:block">
                {p.location}
                {p.year ? ` · ${p.year}` : ''}
              </span>
              <span className="hidden text-sm sm:block">
                {p.priceNow ? (
                  <>
                    {p.priceFrom && <span className="mr-2 text-stone line-through">{p.priceFrom}</span>}
                    <b className="font-semibold">{p.priceNow}</b>
                  </>
                ) : (
                  <span className="italic text-stone">{p.status === 'Upcoming' ? 'Launching soon' : 'Price on request'}</span>
                )}
              </span>
              <span
                className={`justify-self-end rounded-full px-3.5 py-1.5 text-[0.62rem] font-bold uppercase tracking-[0.14em] ${
                  p.status === 'On-going' ? 'bg-brass text-ink' : p.status === 'Upcoming' ? 'border border-ink' : 'bg-ink text-ivory'
                }`}
              >
                {p.status}
              </span>
              <span className="col-start-2 col-end-4 text-xs text-stone sm:hidden">
                {p.location}
                {p.year ? ` · ${p.year}` : ''} · {p.priceNow ?? (p.status === 'Upcoming' ? 'Launching soon' : 'Price on request')}
              </span>
            </li>
          ))}
        </ul>
      </div>

      {/* Cursor-following image preview (desktop) */}
      <AnimatePresence>
        {hover && (
          <motion.div
            key="preview"
            style={{ x: sx, y: sy }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.85 }}
            transition={{ duration: 0.25 }}
            className="pointer-events-none fixed left-0 top-0 z-50 hidden h-60 w-80 overflow-hidden rounded-2xl shadow-2xl lg:block"
          >
            <ProjectVisual name={hover} sizes="320px" />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
