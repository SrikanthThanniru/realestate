'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import EnquiryForm, { ENQUIRY_SENT_KEY } from './EnquiryForm';

const SCROLL_TRIGGER = 350; // px scrolled before the popup opens

const flag = (k: string) => {
  try {
    return sessionStorage.getItem(k) === '1';
  } catch {
    return false;
  }
};

/** Enquiry popup that opens once per page load after the visitor scrolls a little (unless they already enquired). */
export default function EnquiryPopup() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (flag(ENQUIRY_SENT_KEY)) return;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onScroll = () => {
      if (window.scrollY < SCROLL_TRIGGER || timer) return;
      window.removeEventListener('scroll', onScroll);
      timer = setTimeout(() => {
        if (!flag(ENQUIRY_SENT_KEY)) setOpen(true);
      }, 600);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer) clearTimeout(timer);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[350] flex items-end justify-center bg-ink/75 backdrop-blur-md sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setOpen(false)}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="enquiry-popup-title"
            onClick={(e) => e.stopPropagation()}
            initial={{ y: 80, opacity: 0, scale: 0.98 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="grain relative max-h-[94svh] w-full max-w-lg overflow-y-auto rounded-t-[1.75rem] border border-white/10 bg-ink p-6 text-ivory sm:rounded-[1.75rem] sm:p-10"
          >
            <button
              onClick={() => setOpen(false)}
              aria-label="Close"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-lg transition-colors hover:bg-white/10"
            >
              ✕
            </button>
            <span className="eyebrow eyebrow-light">Enquire Now</span>
            <h2 id="enquiry-popup-title" className="mt-4 pr-10 font-display text-4xl font-light leading-tight">
              Find your next home. <span className="italic text-brass">Let’s talk.</span>
            </h2>
            <p className="mt-3 text-sm text-ivory/65">
              Share your details for pricing, floor plans and site visit appointments.
            </p>
            <div className="mt-4">
              <EnquiryForm idPrefix="popup" compact />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
