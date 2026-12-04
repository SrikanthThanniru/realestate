'use client';

import { useEffect, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion,useScroll, useTransform } from 'framer-motion';
import { projects, featuredDetails } from './data';
import ProjectVisual from './ProjectVisual';
import { useProjectModal } from './ProjectModal';

const featured = featuredDetails.map((f) => ({ ...f, p: projects.find((x) => x.name === f.name)! }));

function Card({ f, i }: { f: (typeof featured)[number]; i: number }) {
  const openModal = useProjectModal();
  const router = useRouter();
  const pages: Record<string, string> = { Spanesta: '/spanesta', 'Sparkle Haven': '/sparkle-haven' };
  const open = (n: string) => (pages[n] ? router.push(pages[n]) : openModal(n));
  return (
    <article
      onClick={() => open(f.name)}
      onKeyDown={(e) => e.key === 'Enter' && open(f.name)}
      role="button"
      tabIndex={0}
      data-cursor
      data-label="View"
      className="group relative flex h-[calc(100svh-11.5rem)] max-h-[700px] min-h-[500px] flex-col w-[min(86vw,580px)] shrink-0 cursor-pointer snap-center overflow-hidden rounded-[1.75rem] border border-white/10 bg-night lg:w-[min(38vw,580px)]">
      <div className="relative h-[36%] shrink-0 overflow-hidden">
        <ProjectVisual name={f.name} sizes="(min-width:1024px) 38vw, 86vw" className="transition-transform duration-[1400ms] ease-smooth group-hover:scale-105" />
      </div>
      <div className="flex min-h-0 flex-1 flex-col p-6 text-ivory">
        <p className="text-[0.7rem] uppercase tracking-[0.2em] text-brass">{f.tagline}</p>
        <h3 className="mt-1.5 font-display text-3xl font-light">{f.name}</h3>
        <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-ivory/70">{f.summary}</p>
        <dl className="mt-4 grid grid-cols-2 gap-x-5 gap-y-2.5 border-t border-white/20 pt-3.5 text-xs">
          {f.specs.slice(0, 4).map(([k, v]) => (
            <div key={k}>
              <dt className="uppercase tracking-[0.16em] text-ivory/45">{k}</dt>
              <dd className="mt-0.5 text-sm text-ivory">{v}</dd>
            </div>
          ))}
        </dl>
        <span className="mt-auto inline-block pt-3 font-semibold text-brass transition-transform duration-300 group-hover:translate-x-1">
          {f.cta} →
        </span>
      </div>
    </article>
  );
}

function Heading() {
  return (
    <div className="shrink-0 pr-6 lg:w-[min(30vw,460px)]">
      <span className="eyebrow eyebrow-light">Our Projects</span>
      <h2 className="mt-5 font-display text-[clamp(2.4rem,5vw,4.6rem)] font-light leading-[1.02] text-ivory">
        Explore Our Residential Projects <span className="italic text-brass">in Hyderabad</span>
      </h2>
      <p className="mt-6 max-w-sm text-ivory/65">
        Looking for a villa with private amenities or a residential plot to build your dream home? Explore our current developments and find a property that suits your plans.</p>
    </div>
  );
}

export default function ProjectsPinned() {
  const ref = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [dist, setDist] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 80));
    };
    measure();
    const t = setTimeout(measure, 600);
    window.addEventListener('resize', measure);
    return () => {
      clearTimeout(t);
      window.removeEventListener('resize', measure);
    };
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="projects" className="bg-night text-ivory">
      {/* Desktop: pinned horizontal journey */}
      <div ref={ref} className="relative hidden lg:block" style={{ height: `calc(100vh + ${dist}px)` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden pb-14 pt-24">
          <motion.div ref={track} style={{ x }} className="flex items-center gap-8 pl-12 pr-24 xl:pl-[6vw]">
            <Heading />
            {featured.map((f, i) => (
              <Card key={f.name} f={f} i={i} />
            ))}
          <a href="#portfolio" className="mr-8 shrink-0 self-center whitespace-nowrap rounded-full bg-brass px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink">View All Projects →</a>
          </motion.div>
          <div className="absolute inset-x-12 bottom-8 h-px bg-white/15 xl:inset-x-[6vw]">
            <motion.div style={{ scaleX: bar }} className="h-px origin-left bg-brass" />
          </div>
        </div>
      </div>

      {/* Mobile / tablet: native snap scroller */}
      <div className="px-5 py-20 sm:px-8 lg:hidden">
        <Heading />
        <div className="no-scrollbar -mx-5 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-5 sm:-mx-8 sm:px-8">
          {featured.map((f, i) => (
              <Card key={f.name} f={f} i={i} />
            ))}
        <a href="#portfolio" className="mt-8 inline-block rounded-full bg-brass px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink">View All Projects →</a>
        </div>
      </div>
    </section>
  );
}
