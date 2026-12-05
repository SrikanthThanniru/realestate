'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { completedProjects, earlierPlotted, projectLogos } from './data';
import ProjectVisual from './ProjectVisual';

const inr = (n: number) => '₹' + n.toLocaleString('en-IN');

export default function CompletedProjects() {
  return (
    <section id="completed" className="bg-paper px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow">Our Completed Developments</span>
        <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
          Homes We’ve <span className="italic text-brassdeep">Already Built</span>
        </h2>
        <div className="mt-6 grid gap-4 text-stone lg:grid-cols-2 lg:gap-12">
          <p className="leading-relaxed">
            Our completed residential projects represent our experience in developing villas and plotted communities
            across Hyderabad and nearby locations.
          </p>
          <p className="leading-relaxed">Here are some of our completed villa developments.</p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {completedProjects.map((p, i) => (
            <motion.article
              key={p.name}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: i * 0.1 }}
              className="group overflow-hidden rounded-[1.75rem] border border-line bg-ivory"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <ProjectVisual name={p.name} sizes="(min-width:768px) 33vw, 100vw" className="transition-transform duration-[1400ms] ease-smooth group-hover:scale-110" />
              </div>
              <div className="p-7">
                <h3 className="font-display text-3xl font-light">{p.name}</h3>
                <dl className="mt-5 space-y-2 text-sm">
                  {[['Location', p.location], ['Completion Year', p.year], ['Project Type', p.type]].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-line pb-2">
                      <dt className="text-stone">{k}</dt>
                      <dd>{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href="#footprint" className="mt-5 inline-block text-sm font-semibold text-brassdeep">View Location →</a>
              </div>
            </motion.article>
          ))}
        </div>

        <a href="/projects/completed" className="mt-10 inline-block rounded-full bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ivory transition-transform hover:scale-105">
          View All Completed Projects →
        </a>

        <div className="mt-24">
          <h3 className="font-display text-3xl font-light">Earlier Residential Plotted Developments</h3>
          <p className="mt-3 text-sm text-stone">Current prices (2024), per sq. ft.</p>

          {/* Desktop / tablet: table */}
          <div className="mt-6 hidden overflow-x-auto rounded-2xl border border-line md:block">
            <table className="w-full min-w-[900px] text-left text-sm">
              <thead className="bg-ink text-ivory">
                <tr>
                  {['Project', 'Location', 'Layout Approved', 'Project Started', 'Acres', 'Current Price / sft', 'Map'].map((h) => (
                    <th key={h} className="px-5 py-4 text-[0.68rem] font-semibold uppercase tracking-[0.18em]">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {earlierPlotted.map((p) => (
                  <tr key={p.name} className="border-t border-line align-middle transition-colors hover:bg-ivory">
                    <td className="px-5 py-3.5">
                      <div className="font-medium">{p.name}</div>
                      {p.lp && <div className="mt-0.5 text-[0.7rem] text-stone">LP No. {p.lp}</div>}
                    </td>
                    <td className="px-5 py-3.5 text-stone">{p.location}</td>
                    <td className="px-5 py-3.5 tabular-nums text-stone">{p.layoutYear}</td>
                    <td className="px-5 py-3.5 tabular-nums text-stone">
                      <span className={p.year === 'On-Going' ? 'font-semibold text-brassdeep' : ''}>{p.year}</span>
                    </td>
                    <td className="px-5 py-3.5 tabular-nums text-stone">{p.acres ? p.acres : '—'}</td>
                    <td className="px-5 py-3.5 font-semibold tabular-nums">{inr(p.currentPrice)}</td>
                    <td className="px-5 py-3.5">
                      <a href={p.map} target="_blank" rel="noopener noreferrer" className="whitespace-nowrap text-xs font-semibold text-brassdeep hover:underline">View Map ↗</a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile: cards */}
          <div className="mt-6 grid gap-4 md:hidden">
            {earlierPlotted.map((p) => (
              <article key={p.name} className="rounded-2xl border border-line bg-ivory p-5">
                <div className="flex items-center gap-4">
                  <div>
                    <h4 className="font-display text-xl">{p.name}</h4>
                    <p className="text-xs text-stone">{p.location}</p>
                  </div>
                </div>
                <dl className="mt-4 space-y-2 text-sm">
                  {[
                    ['Layout Approved', String(p.layoutYear)],
                    ['Project Started', p.year],
                    ['Acres', p.acres ? String(p.acres) : '—'],
                    ['Current Price / sft', inr(p.currentPrice)],
                    ...(p.lp ? [['LP No.', p.lp]] : []),
                  ].map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-4 border-b border-line pb-2">
                      <dt className="text-stone">{k}</dt>
                      <dd className="text-right tabular-nums">{v}</dd>
                    </div>
                  ))}
                </dl>
                <a href={p.map} target="_blank" rel="noopener noreferrer" className="mt-4 inline-block text-sm font-semibold text-brassdeep">View Map ↗</a>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
