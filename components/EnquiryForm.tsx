'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { contact } from './data';

const input =
  'w-full border-0 border-b border-white/25 bg-transparent px-0 py-4 text-ivory outline-none transition-colors placeholder:text-ivory/40 focus:border-brass';

export const PROJECT_OPTIONS = ['Sparkle Haven', 'Spanesta', 'Spalena WavOn', 'Other Projects'];
export const ENQUIRY_SENT_KEY = 'enquiry-sent';

type OtpState = 'idle' | 'sending' | 'sent' | 'verifying' | 'verified';

export default function EnquiryForm({
  idPrefix,
  compact = false,
  listenSelect = false,
  onSent,
}: {
  idPrefix: string;
  /** Single-column layout for narrow containers such as the popup. */
  compact?: boolean;
  /** Pre-select the project when a `select-project` event fires. */
  listenSelect?: boolean;
  onSent?: () => void;
}) {
  const [sent, setSent] = useState(false);
  const [project, setProject] = useState('');
  const [phone, setPhone] = useState('');
  const [otp, setOtp] = useState('');
  const [otpState, setOtpState] = useState<OtpState>('idle');
  const [token, setToken] = useState('');
  const [otpMsg, setOtpMsg] = useState<{ text: string; error?: boolean } | null>(null);
  const [cooldown, setCooldown] = useState(0);

  useEffect(() => {
    if (!listenSelect) return;
    const on = (e: Event) => {
      setProject((e as CustomEvent<string>).detail);
      setSent(false);
    };
    window.addEventListener('select-project', on);
    return () => window.removeEventListener('select-project', on);
  }, [listenSelect]);

  useEffect(() => {
    if (!cooldown) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const id = (s: string) => `${idPrefix}-${s}`;
  const verified = otpState === 'verified';

  const onPhoneChange = (v: string) => {
    setPhone(v);
    if (otpState !== 'idle') {
      setOtpState('idle');
      setOtp('');
      setToken('');
      setOtpMsg(null);
    }
  };

  const sendOtp = async () => {
    setOtpState('sending');
    setOtpMsg(null);
    try {
      const res = await fetch('/api/otp/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Could not send OTP.');
      setToken(data.token);
      setOtpState('sent');
      setCooldown(30);
      setOtpMsg({ text: data.devCode ? `Dev mode: your OTP is ${data.devCode}` : 'OTP sent to your mobile number.' });
    } catch (err) {
      setOtpState(token ? 'sent' : 'idle');
      setOtpMsg({ text: (err as Error).message, error: true });
    }
  };

  const verifyOtp = async () => {
    setOtpState('verifying');
    setOtpMsg(null);
    try {
      const res = await fetch('/api/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code: otp, token }),
      });
      const data = await res.json();
      if (!data.ok) throw new Error(data.error || 'Incorrect OTP.');
      setOtpState('verified');
      setOtpMsg({ text: 'Mobile number verified.' });
    } catch (err) {
      setOtpState('sent');
      setOtpMsg({ text: (err as Error).message, error: true });
    }
  };

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!verified) {
      setOtpMsg({ text: 'Please verify your mobile number with the OTP first.', error: true });
      return;
    }
    const f = new FormData(e.currentTarget);
    const msg = [
      `Hello ${contact.companyLong}, I'd like to enquire about your projects.`,
      `Name: ${f.get('name')}`,
      `Phone: ${phone} (verified)`,
      f.get('project') ? `Interested in: ${f.get('project')}` : '',
      f.get('note') ? `Note: ${f.get('note')}` : '',
    ]
      .filter(Boolean)
      .join('\n');
    window.open(`https://wa.me/${contact.whatsapp}?text=${encodeURIComponent(msg)}`, '_blank', 'noopener');
    try {
      sessionStorage.setItem(ENQUIRY_SENT_KEY, '1');
    } catch {}
    setSent(true);
    onSent?.();
  };

  const reset = () => {
    setSent(false);
    setOtp('');
    setOtpState('idle');
    setToken('');
    setOtpMsg(null);
  };

  const otpButton = (() => {
    if (verified) return { label: '✓ Verified', disabled: true, onClick: undefined };
    if (otpState === 'sending') return { label: 'Sending…', disabled: true, onClick: undefined };
    if (otpState === 'verifying') return { label: 'Verifying…', disabled: true, onClick: undefined };
    if (otpState === 'sent' && otp.length === 6) return { label: 'Verify', disabled: false, onClick: verifyOtp };
    if (otpState === 'sent')
      return cooldown
        ? { label: `Resend in ${cooldown}s`, disabled: true, onClick: undefined }
        : { label: 'Resend OTP', disabled: false, onClick: sendOtp };
    return { label: 'Get OTP', disabled: phone.replace(/\D/g, '').length < 10, onClick: sendOtp };
  })();

  const span = compact ? '' : 'sm:col-span-2';
  const status = otpMsg && (
    <p className={`text-xs ${span} ${otpMsg.error ? 'text-red-400' : 'text-ivory/60'}`} role="status">
      {otpMsg.text}
    </p>
  );

  return (
    <AnimatePresence mode="wait">
      {sent ? (
        <motion.div key="ok" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="py-16 text-center">
          <p className="font-display text-4xl font-light text-brass">Thank you.</p>
          <p className="mx-auto mt-4 max-w-sm text-ivory/70">
            Your request is ready in WhatsApp — press send and our team will reach out within one business day.
          </p>
          <button onClick={reset} className="mt-8 text-xs uppercase tracking-[0.2em] underline underline-offset-4">
            Send another
          </button>
        </motion.div>
      ) : (
        <motion.form
          key="form"
          onSubmit={onSubmit}
          exit={{ opacity: 0 }}
          className={`grid gap-2 ${compact ? '' : 'sm:grid-cols-2 sm:gap-x-8'}`}
        >
          <label className="sr-only" htmlFor={id('name')}>Full name</label>
          <input id={id('name')} name="name" required placeholder="Full name" autoComplete="name" className={input} />

          <label className="sr-only" htmlFor={id('phone')}>Mobile number</label>
          <input
            id={id('phone')}
            name="phone"
            type="tel"
            inputMode="numeric"
            required
            autoComplete="tel-national"
            placeholder="Mobile number"
            value={phone}
            onChange={(e) => onPhoneChange(e.target.value)}
            className={input}
          />

          <div className="relative">
            <label className="sr-only" htmlFor={id('otp')}>OTP</label>
            <input
              id={id('otp')}
              name="otp"
              inputMode="numeric"
              autoComplete="one-time-code"
              maxLength={6}
              placeholder={otpState === 'idle' || otpState === 'sending' ? 'Get OTP on your mobile' : 'Enter 6-digit OTP'}
              value={otp}
              onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
              onKeyDown={(e) => {
                if (e.key === 'Enter' && otpState === 'sent' && otp.length === 6) {
                  e.preventDefault();
                  verifyOtp();
                }
              }}
              disabled={otpState === 'idle' || otpState === 'sending' || verified}
              className={`${input} pr-32 tracking-[0.3em] placeholder:tracking-normal disabled:opacity-70`}
            />
            <button
              type="button"
              onClick={otpButton.onClick}
              disabled={otpButton.disabled}
              className={`absolute right-0 top-1/2 -translate-y-1/2 rounded-full px-4 py-2 text-[0.65rem] font-bold uppercase tracking-[0.16em] transition-colors ${
                verified
                  ? 'text-emerald-400'
                  : 'border border-brass/60 text-brass hover:bg-brass hover:text-ink disabled:border-white/15 disabled:text-ivory/40 disabled:hover:bg-transparent'
              }`}
            >
              {otpButton.label}
            </button>
          </div>

          {compact && status}

          <label className="sr-only" htmlFor={id('project')}>Interested project</label>
          <select
            id={id('project')}
            name="project"
            value={project}
            onChange={(e) => setProject(e.target.value)}
            className={`${input} [&>option]:text-ink`}
          >
            <option value="">Interested project</option>
            {PROJECT_OPTIONS.map((n) => (
              <option key={n} value={n}>{n}</option>
            ))}
          </select>

          {!compact && status}

          <label className="sr-only" htmlFor={id('note')}>Message</label>
          <textarea id={id('note')} name="note" rows={compact ? 2 : 3} placeholder="Message" className={`${input} ${span}`} />
          <button
            type="submit"
            disabled={!verified}
            className={`mt-6 rounded-full bg-brass px-8 py-5 text-[0.75rem] font-bold uppercase tracking-[0.18em] text-ink transition-all duration-300 ease-smooth enabled:hover:scale-[1.02] disabled:cursor-not-allowed disabled:opacity-50 ${span}`}
          >
            Submit Enquiry →
          </button>
          <p className={`mt-3 text-xs text-ivory/45 ${span}`}>
            {verified
              ? 'Submitting opens WhatsApp with your details pre-filled. We never share your information.'
              : 'Verify your mobile number with the OTP to submit. We never share your information.'}
          </p>
        </motion.form>
      )}
    </AnimatePresence>
  );
}
