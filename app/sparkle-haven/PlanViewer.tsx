'use client';

import { useState } from 'react';
import Image from 'next/image';

const facings = ['east', 'west'] as const;
const floors = ['ground', 'first', 'second'] as const;

export default function PlanViewer() {
  const [facing, setFacing] = useState<(typeof facings)[number]>('east');
  const [floor, setFloor] = useState<(typeof floors)[number]>('ground');
  const pill = (on: boolean) =>
    `rounded-full px-5 py-2.5 text-xs font-bold uppercase tracking-[0.14em] transition ${on ? 'bg-ink text-ivory' : 'border border-ink/25 hover:bg-ink/5'}`;

  return (
    <div>
      <div className="flex flex-wrap gap-2">
        {facings.map((f) => (
          <button key={f} onClick={() => setFacing(f)} className={pill(facing === f)}>
            Haven {f}
          </button>
        ))}
        <span className="mx-2 hidden w-px bg-line sm:block" />
        {floors.map((f) => (
          <button key={f} onClick={() => setFloor(f)} className={pill(floor === f)}>
            {f} floor
          </button>
        ))}
      </div>
      <div className="relative mt-6 aspect-[4/3] overflow-hidden rounded-2xl bg-white">
        <Image
          key={`${facing}-${floor}`}
          src={`/projects/sparkle-haven/plan-${facing}-${floor}.webp`}
          alt={`Haven ${facing}, ${floor} floor, 4 BHK`}
          fill
          sizes="(min-width:1024px) 70vw, 100vw"
          className="object-contain p-2"
        />
      </div>
    </div>
  );
}
