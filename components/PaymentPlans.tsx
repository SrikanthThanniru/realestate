import Reveal from './Reveal';
import { paymentBenefits } from './data';

export default function PaymentPlans() {
  return (
    <section id="payment" className="bg-ivory px-5 py-28 sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <Reveal>
          <span className="eyebrow">Flexible Homeownership</span>
          <h2 className="mt-5 max-w-3xl font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
            Explore Payment Plans for <span className="italic text-brassdeep">Your New Home</span>
          </h2>
          <div className="mt-6 grid gap-4 text-stone lg:grid-cols-2 lg:gap-12">
            <p className="leading-relaxed">
              Buying a villa is a significant investment. Understanding the payment structure and available financing
              options can help you plan your purchase with greater clarity.
            </p>
            <p className="leading-relaxed">
              Sri Jagathswapna offers eligible homebuyers access to the following payment benefits under applicable
              project offers.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {paymentBenefits.map((b) => (
            <div key={b.t} className="bg-paper p-7">
              {b.pre && <p className="text-[0.68rem] uppercase tracking-[0.2em] text-stone">{b.pre}</p>}
              <p className="font-display text-[clamp(3rem,5vw,4.5rem)] font-light leading-none">
                {b.big}
                {b.big !== '18' && <span className="text-brassdeep">%</span>}
              </p>
              <h3 className="mt-4 font-display text-xl font-light">{b.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-stone">{b.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <a href="#contact" className="inline-block self-start rounded-full bg-ink px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ivory transition-transform hover:scale-105">
            Enquire About Payment Plans →
          </a>
          <p className="max-w-xl text-xs text-stone">
            Terms and conditions apply. Financing is subject to lender approval, buyer eligibility and the applicable
            project offer. Confirm the current offer details with our sales team.
          </p>
        </div>
      </div>
    </section>
  );
}
