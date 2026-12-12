'use client';

import { useRef } from 'react';
import Image from 'next/image';
import { motion, useMotionTemplate, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import Magnetic from './Magnetic';
import Particles from './Particles';

const ease = [0.16, 1, 0.3, 1] as const;
const START = 2.1; // after the preloader curtain

function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.12em]">
      <motion.span
        className="block"
        initial={{ y: '110%' }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, ease, delay: START + delay }}
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1.25]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const mx = useSpring(useMotionValue(900), { stiffness: 90, damping: 20 });
  const my = useSpring(useMotionValue(380), { stiffness: 90, damping: 20 });
  const spot = useMotionTemplate`radial-gradient(320px circle at ${mx}px ${my}px, rgba(255,238,205,.16), rgba(255,220,160,.06) 45%, rgba(255,220,160,0) 75%)`;
  const spotOpacity = useSpring(0, { stiffness: 80, damping: 20 });

  return (
    <section
      id="top"
      ref={ref}
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(e.clientX - r.left);
        my.set(e.clientY - r.top);
      }}
      onMouseEnter={() => spotOpacity.set(1)}
      onMouseLeave={() => spotOpacity.set(0)}
      className="grain relative h-[100svh] min-h-[680px] overflow-hidden bg-ink text-ivory"
    >
      <motion.div style={{ y, scale }} className="absolute inset-0">
        <Image src="/home/hero-banner.jpg" alt="A couple looking out over a Sri Jagathswapna villa community" fill priority sizes="100vw" className="object-cover object-[60%_50%] brightness-110 saturate-[1.1]" />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-transparent via-45% to-ink/55" />
      <Particles />
      <div className="absolute inset-0 bg-gradient-to-r from-ink/80 via-ink/45 via-40% to-transparent to-65%" />
      {/* cursor spotlight: a warm pool of light that brightens the image around the pointer */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0 hidden mix-blend-screen md:block"
        style={{ background: spot, opacity: spotOpacity }}
      />

      <motion.div style={{ opacity: fade }} className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-end px-5 pb-10 sm:px-8 lg:px-12">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: START }}
          className="eyebrow eyebrow-light mb-6 [text-shadow:0_1px_10px_rgba(10,14,19,0.6)]"
        >
          Real Estate Developers in Hyderabad
        </motion.p>

        <h1 className="font-display text-[clamp(2.8rem,8vw,7.5rem)] font-light leading-[0.95] tracking-tight [text-shadow:0_2px_24px_rgba(10,14,19,0.45)]">
          <Line delay={0}>Find a Home</Line>
          <Line delay={0.12}>
            That <span className="shimmer italic [text-shadow:none]">Feels</span> Right
          </Line>
        </h1>

        <div className="mt-10 flex flex-col gap-8 border-t border-white/15 pt-6 md:flex-row md:items-end md:justify-between">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: START + 0.6 }}
            className="max-w-xl text-[0.95rem] leading-relaxed text-ivory/85"
          >
            Sri Jagathswapna develops villas, gated communities and residential plots across Hyderabad. Our
            projects combine practical layouts, quality construction and amenities that make everyday living
            comfortable.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease, delay: START + 0.7 }}
            className="flex flex-wrap items-center gap-4"
          >
            <Magnetic>
              <a href="#projects" className="block rounded-full bg-brass px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink">
                View Our Projects
              </a>
            </Magnetic>
            <Magnetic>
              <a href="#contact" className="block rounded-full border border-white/30 px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-white/10">
                Book a Site Visit
              </a>
            </Magnetic>
            <span className="ml-2 hidden animate-floatY text-[0.65rem] uppercase tracking-[0.3em] text-ivory/50 lg:inline">Scroll ↓</span>
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
