'use client';

import { contact, navLinks } from './data';
import SplitText from './SplitText';
import EnquiryForm from './EnquiryForm';

export default function Contact() {
  return (
    <section id="contact" className="grain relative overflow-hidden bg-ink px-5 py-28 text-ivory sm:px-8 lg:px-12 lg:py-36">
      <div className="mx-auto max-w-[1300px]">
        <span className="eyebrow eyebrow-light">Enquire Now</span>
        <h2 className="mt-5 font-display text-[clamp(2.6rem,7vw,6.5rem)] font-light leading-[0.98]">
          <SplitText text="Looking for your next home?" />
          <br />
          <SplitText text="Let’s talk." className="italic text-brass" delay={0.3} />
        </h2>

        <div className="mt-10 max-w-2xl space-y-3 text-ivory/70">
          <p>Whether you are interested in a luxury villa or a residential plot, our team can help you understand the available options.</p>
          <p>Get in touch to know more about project details, pricing, floor plans and site visit appointments.</p>
          <div className="flex flex-wrap gap-4 pt-5">
            <a href="#enquiry-form" className="rounded-full bg-brass px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] text-ink">Schedule a Site Visit</a>
            <a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="rounded-full border border-white/30 px-8 py-4 text-[0.75rem] font-bold uppercase tracking-[0.16em] transition-colors hover:bg-white/10">Contact Our Team</a>
          </div>
        </div>

        <div className="mt-20 grid gap-16 lg:grid-cols-[1fr_1.2fr]">
          <div className="space-y-8">
            {[
              ['Call', contact.phone, `tel:${contact.phone.replace(/\s/g, '')}`],
              ['WhatsApp', contact.phone, `https://wa.me/${contact.whatsapp}`],
              ['Email', contact.email, `mailto:${contact.email}`],
              ['Visit', contact.address, contact.mapsUrl],
            ].map(([k, v, href]) => (
              <div key={k as string} className="border-b border-white/15 pb-6">
                <p className="text-[0.68rem] uppercase tracking-[0.24em] text-brass">{k}</p>
                {href ? (
                  <a href={href as string} {...(/^https?:/.test(href as string) ? { target: '_blank', rel: 'noopener noreferrer' } : {})} className={`mt-2 block font-display font-light transition-colors hover:text-brass ${k === 'Visit' ? 'text-xl leading-snug sm:text-2xl' : 'text-2xl sm:text-3xl'}`}>
                    {v}
                  </a>
                ) : (
                  <p className="mt-2 font-display text-2xl font-light sm:text-3xl">{v}</p>
                )}
              </div>
            ))}
          </div>

          <div id="enquiry-form" className="scroll-mt-28 rounded-[1.75rem] border border-white/10 bg-white/[0.03] p-6 sm:p-10">
            <EnquiryForm idPrefix="contact" listenSelect />
          </div>
        </div>
      </div>

      <footer className="mx-auto mt-32 max-w-[1300px] border-t border-white/15 pt-10">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="font-display text-2xl font-light">{contact.companyLong}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-ivory/60">Villas, gated communities and residential plots across Hyderabad.</p>
          </div>
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-brass">Quick Links</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              {navLinks.map((l) => (
                <li key={l.href}><a href={l.href} className="transition-colors hover:text-brass">{l.label}</a></li>
              ))}
              <li><a href="#completed" className="transition-colors hover:text-brass">Completed Projects</a></li>
              <li><a href="#testimonials" className="transition-colors hover:text-brass">Testimonials</a></li>
            </ul>
          </div>
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-brass">Our Projects</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              {['Sparkle Haven', 'Spanesta', 'Spalena WavOn', 'Spanzilla'].map((n) => (
                <li key={n}><a href="#projects" className="transition-colors hover:text-brass">{n}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-[0.68rem] uppercase tracking-[0.24em] text-brass">Contact</p>
            <ul className="mt-4 space-y-2 text-sm text-ivory/70">
              <li><a href={`tel:${contact.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-brass">{contact.phone}</a></li>
              <li><a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-brass">WhatsApp</a></li>
              <li><a href={`mailto:${contact.email}`} className="transition-colors hover:text-brass">{contact.email}</a></li>
              <li><a href={contact.mapsUrl} target="_blank" rel="noopener noreferrer" className="leading-relaxed transition-colors hover:text-brass">{contact.address}</a></li>
            </ul>
          </div>
        </div>
        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ivory/50 md:flex-row">
          <span>© {new Date().getFullYear()} {contact.companyLong}</span>
          <span className="max-w-xl">
            Content is indicative and for general information. Please verify pricing, availability and approvals with
            our authorised sales team before booking.
          </span>
        </div>
      </footer>
    </section>
  );
}
