'use client';

import { useState } from 'react';
import Image from 'next/image';

const facings = ['east', 'west'] as const;
const floors = ['ground', 'first', 'second'] as const;

// Pixel size of each plan image (width, height).
const size: Record<string, [number, number]> = {
  'east-ground': [1377, 768],
  'east-first': [1377, 768],
  'east-second': [1377, 768],
  'west-ground': [1376, 768],
  'west-first': [1296, 832],
  'west-second': [1376, 768],
};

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
      <div className="mt-6 bg-ivory">
        {/* Each plan sets its own height from its natural size, so no empty bands appear around it.
            The original file is served as-is (unoptimized) so it stays sharp instead of being recompressed.
            mix-blend-multiply turns the plans' white background into the section's ivory. The ivory is
            painted on this wrapper too, so the blend has it to mix with even when an ancestor isolates it. */}
        <Image
          key={`${facing}-${floor}`}
          src={`/projects/sparkle-haven/plan-${facing}-${floor}.webp`}
          alt={`Haven ${facing}, ${floor} floor, 4 BHK`}
          width={size[`${facing}-${floor}`][0]}
          height={size[`${facing}-${floor}`][1]}
          unoptimized
          className="block h-auto w-full mix-blend-multiply brightness-105"
        />
      </div>
    </div>
  );
}
