'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { differentiators } from './data';

export default function WhatSetsApart() {
  return (
    <section id="why-us" className="bg-paper px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow">What Sets Us Apart</span>
        <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
          What Goes Into a <span className="italic text-brassdeep">Well-Planned Home?</span>
        </h2>
        <div className="mt-6 grid gap-4 text-stone lg:grid-cols-2 lg:gap-12">
          <p className="leading-relaxed">
            Choosing a home involves more than comparing its size and price. The layout, construction, surroundings
            and facilities all contribute to the overall living experience.
          </p>
          <p className="leading-relaxed">
            At Sri Jagathswapna, we consider these factors when planning our residential developments.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {differentiators.map((c, i) => (
            <motion.article
              key={c.t}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
              className="group relative min-h-[360px] overflow-hidden rounded-[1.75rem] bg-ink text-ivory"
            >
              <Image src={c.img} alt="" fill sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw" className="object-cover opacity-60 transition-all duration-[1400ms] ease-smooth group-hover:scale-110 group-hover:opacity-80" />
              <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/50 to-transparent" />
              <span className="absolute left-6 top-4 font-display text-6xl font-light text-brass/80">0{i + 1}</span>
              <div className="absolute inset-x-0 bottom-0 p-7">
                <h3 className="font-display text-2xl font-light">{c.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ivory/70">{c.d}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
