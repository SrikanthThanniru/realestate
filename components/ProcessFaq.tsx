'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { contact } from './data';

const steps = [
  { t: 'Discover', d: 'Share your budget and preferred location; we shortlist the communities that fit.' },
  { t: 'Visit', d: 'Tour the site with our team and see the plots, villas and amenities first-hand.' },
  { t: 'Verify', d: 'Clear title and transparent paperwork, explained step by step.' },
  { t: 'Handover', d: 'Timely registration and possession, with after-sales support you can rely on.' },
];

const faqs = [
  { q: 'What types of properties does Sri Jagathswapna develop?', a: 'Sri Jagathswapna develops luxury villas, gated villa communities and residential plotted developments. Our portfolio includes projects such as Spanesta, Sparkle Haven, Spanzilla and Spalena WavOn across Hyderabad and surrounding locations.' },
  { q: 'Where are your residential projects located?', a: 'Our projects are located in Bacharam, Aushapur, Bandaraviryala and Peerzadiguda. Spanesta is in Bacharam, Sparkle Haven is in Aushapur, Spanzilla is in Peerzadiguda and Spalena WavOn is in Bandaraviryala.' },
  { q: 'Do your villas come with private swimming pools?', a: 'Spanesta offers individual private swimming pools with every 3 BHK villa. Amenities and features vary across our other developments. You can check the respective project pages for details.' },
  { q: 'Are 4 BHK triplex villas available in Hyderabad?', a: 'Yes. Sparkle Haven in Aushapur offers 4 BHK triplex villas with a home theatre. The project also features clubhouse facilities, landscaped gardens and recreational amenities.' },
  { q: 'What amenities are available in your villa communities?', a: 'Amenities vary by project. Selected developments include swimming pools, clubhouses, gyms, landscaped gardens, children’s play areas, indoor games and multipurpose halls. Visit the individual project pages for complete details.' },
  { q: 'Can I get a home loan to purchase a villa?', a: 'Home loan options may be available through eligible lending institutions. Loan approval, the eligible amount and interest rates depend on the lender’s terms and the buyer’s financial eligibility. Contact our team for information about available payment plans.' },
  { q: 'How can I check project approvals and RERA registration?', a: 'You can contact our sales team to request the relevant project approval documents and RERA registration details. You can also verify registered project information through the official Telangana RERA portal.' },
  { q: 'How can I find out the latest villa prices and availability?', a: 'Contact our sales team for current property prices, available configurations, payment schedules and booking information.' },
  { q: 'Are project brochures and floor plans available?', a: 'You can request project brochures and available floor plans through our website or by contacting our sales team.' },
  { q: 'How can I schedule a site visit?', a: `You can submit an enquiry through our website or call us at ${contact.phone}. Our team will assist you in arranging a visit to your preferred project.` },
];

export default function ProcessFaq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section className="relative z-10 -mt-10 rounded-t-[2.5rem] bg-night px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow eyebrow-light">How it works</span>
        <h2 className="mt-5 font-display text-[clamp(2.2rem,4.6vw,4rem)] font-light leading-[1.02]">
          From first call to <span className="italic text-brass">front door.</span>
        </h2>

        <ol className="mt-16 grid gap-10 md:grid-cols-4">
          {steps.map((s, i) => (
            <motion.li
              key={s.t}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="relative border-t border-white/20 pt-6"
            >
              <span className="absolute -top-1.5 left-0 h-3 w-3 rounded-full bg-brass" />
              <span className="font-display text-5xl font-light text-brass">0{i + 1}</span>
              <h3 className="mt-4 font-display text-2xl font-light">{s.t}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ivory/65">{s.d}</p>
            </motion.li>
          ))}
        </ol>

        <div className="mt-28 grid gap-12 lg:grid-cols-[0.8fr_1.6fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <span className="eyebrow eyebrow-light">FAQ</span>
            <h2 id="faq" className="mt-5 scroll-mt-28 font-display text-[clamp(1.9rem,3.2vw,2.8rem)] font-light leading-[1.1]">
              Frequently Asked Questions About <span className="italic text-brass">Our Projects</span>
            </h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory/60">
              Can’t find what you are looking for? Our team will gladly help with project details, pricing, approvals and site visits.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#enquiry-form" className="rounded-full bg-brass px-6 py-3 text-[0.72rem] font-bold uppercase tracking-[0.16em] text-ink">Schedule a Site Visit</a>
              <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="rounded-full border border-white/30 px-6 py-3 text-[0.72rem] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-white/10">{contact.phone}</a>
            </div>
          </div>
          <div className="divide-y divide-white/15 border-y border-white/15">
            {faqs.map((f, i) => (
              <div key={f.q}>
                <button
                  type="button"
                  aria-expanded={open === i}
                  onClick={() => setOpen(open === i ? null : i)}
                  className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-xl font-light"
                >
                  {f.q}
                  <span aria-hidden className={`text-3xl text-brass transition-transform duration-300 ${open === i ? 'rotate-45' : ''}`}>+</span>
                </button>
                <div className={`grid transition-all duration-500 ease-smooth ${open === i ? 'grid-rows-[1fr] pb-6' : 'grid-rows-[0fr]'}`}>
                  <p className="overflow-hidden text-ivory/65">{f.a}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
