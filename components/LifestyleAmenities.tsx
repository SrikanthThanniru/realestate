import Reveal from './Reveal';
import { lifestyle } from './data';

export default function LifestyleAmenities() {
  return (
    <section id="amenities" className="bg-night px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <Reveal>
          <span className="eyebrow eyebrow-light">Community Living</span>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
            Amenities That Add More to <span className="italic text-brass">Everyday Living</span>
          </h2>
          <div className="mt-6 grid gap-4 text-ivory/65 lg:grid-cols-2 lg:gap-12">
            <p className="leading-relaxed">
              A residential community should offer more than just a place to stay. Spaces for fitness, recreation and
              social activities can make everyday routines more enjoyable.
            </p>
            <p className="leading-relaxed">Our selected villa developments include amenities for different age groups and interests.</p>
          </div>
        </Reveal>

        <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {lifestyle.map((a, i) => (
            <li key={a.t} className="group bg-night p-7 transition-colors duration-500 hover:bg-ink">
              <span className="text-xs tabular-nums text-brass">0{i + 1}</span>
              <h3 className="mt-8 font-display text-2xl font-light leading-tight">{a.t}</h3>
              <p className="mt-3 text-sm leading-relaxed text-ivory/65">{a.d}</p>
            </li>
          ))}
        </ul>

        <a href="#projects" className="mt-12 inline-block rounded-full bg-brass px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink transition-transform hover:scale-105">
          Explore Our Villa Projects →
        </a>
      </div>
    </section>
  );
}
