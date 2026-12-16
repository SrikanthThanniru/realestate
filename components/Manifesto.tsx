'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, MotionValue, useInView, useScroll, useTransform } from 'framer-motion';
import Image from 'next/image';
import { stats } from './data';

const text =
  'A Good Home Starts With The Right Planning, A Well-Connected Location And Spaces That Work For Everyday Life.';
const words = text.split(' ');

function Word({ w, p, range }: { w: string; p: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(p, range, [0.14, 1]);
  return (
    <motion.span style={{ opacity }} className="mr-[0.28em] inline-block">
      {w}
    </motion.span>
  );
}

function Counter({ value }: { value: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: '-10% 0px' });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf: number;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / 1600);
      setN(Math.round((1 - Math.pow(1 - t, 4)) * value));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return <span ref={ref}>{n.toLocaleString('en-IN')}</span>;
}

export default function Manifesto() {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] });

  return (
    <section id="about" className="bg-paper px-5 py-28 sm:px-8 lg:px-12 lg:py-40">
      <div className="mx-auto max-w-[1300px]">
        <div className="grid items-center gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div>
            <span className="eyebrow">About Sri Jagathswapna</span>
            <h2 className="mt-5 max-w-3xl font-display text-[clamp(1.4rem,2.4vw,2rem)] font-normal text-brassdeep">
              Over a Decade of Building Homes in Hyderabad
            </h2>
            <p ref={ref} className="mt-8 font-display text-[clamp(1.6rem,3vw,2.8rem)] font-light leading-[1.18] text-ink">
              {words.map((w, i) => (
                <Word key={i} w={w} p={scrollYProgress} range={[i / words.length, Math.min(1, (i + 3) / words.length)]} />
              ))}
            </p>

            <div className="mt-10 space-y-5 text-stone">
              <p className="leading-relaxed">
                For over a decade, Sri Jagathswapna has been developing residential properties across Hyderabad. Our
                portfolio includes luxury villas, gated communities and residential plotted developments, with projects
                designed to suit different homeownership needs.
              </p>
              <p className="leading-relaxed">
                We focus on practical layouts, quality construction, open spaces and useful amenities. Whether you are
                looking for a ready-to-enjoy villa or a plot to build your own home, we offer residential options worth
                considering.
              </p>
            </div>
            <a href="/about-us" className="mt-10 inline-block rounded-full bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ivory transition-transform hover:scale-105">
              Know More About Us →
            </a>
          </div>

          <div className="relative aspect-[1616/1296] overflow-hidden rounded-2xl">
            <Image
              src="/home/about-engineering.jpg"
              alt="Sri Jagathswapna construction and infrastructure work: villa structures, drainage, roads, reinforcement and site engineers"
              fill
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>

        <div className="mt-24 grid grid-cols-2 gap-y-12 border-t border-line pt-12 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="border-l border-line pl-6">
              <p className="font-display text-[clamp(2.6rem,6vw,5rem)] font-light leading-none text-ink">
                <Counter value={s.value} />
                <span className="text-brassdeep">{s.suffix}</span>
              </p>
              <p className="mt-3 text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-stone">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
