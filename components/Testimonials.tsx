import Reveal from './Reveal';

export default function Testimonials() {
  return (
    <section id="testimonials" className="bg-ivory px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
      <Reveal className="mx-auto grid max-w-[1300px] gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end">
        <div>
          <span className="eyebrow">Customer Experiences</span>
          <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
            Hear From Our <span className="italic text-brassdeep">Homeowners</span>
          </h2>
        </div>
        <div>
          <p className="leading-relaxed text-stone">
            Choosing a property is an important decision. Hear directly from people who have purchased homes or
            plots through Sri Jagathswapna.
          </p>
          <p className="mt-3 leading-relaxed text-stone">Read their experiences and learn more about their homebuying journey.</p>
          <a href="#contact" className="mt-8 inline-block rounded-full bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ivory transition-transform hover:scale-105">
            Read Customer Reviews →
          </a>
        </div>
      </Reveal>
    </section>
  );
}
