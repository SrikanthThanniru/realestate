import { createHmac, randomInt, timingSafeEqual } from 'crypto';

const TTL_MS = 5 * 60 * 1000;

function secret() {
  const s = process.env.OTP_SECRET;
  if (s) return s;
  if (process.env.NODE_ENV === 'production') throw new Error('OTP_SECRET is not set');
  return 'dev-only-otp-secret';
}

/** Accepts 10-digit Indian mobile numbers with optional +91 / 91 / 0 prefix. */
export function normalizePhone(raw: unknown): string | null {
  if (typeof raw !== 'string') return null;
  let d = raw.replace(/\D/g, '');
  if (d.length === 12 && d.startsWith('91')) d = d.slice(2);
  else if (d.length === 11 && d.startsWith('0')) d = d.slice(1);
  return /^[6-9]\d{9}$/.test(d) ? d : null;
}

const sign = (phone: string, code: string, exp: number) =>
  createHmac('sha256', secret()).update(`${phone}|${code}|${exp}`).digest('base64url');

export function issue(phone: string) {
  const code = String(randomInt(0, 1_000_000)).padStart(6, '0');
  const exp = Date.now() + TTL_MS;
  return { code, token: `${exp}.${sign(phone, code, exp)}` };
}

export function check(phone: string, code: string, token: string) {
  const [expStr, mac] = token.split('.');
  const exp = Number(expStr);
  if (!exp || !mac || Date.now() > exp) return false;
  const a = Buffer.from(sign(phone, code, exp));
  const b = Buffer.from(mac);
  return a.length === b.length && timingSafeEqual(a, b);
}

/** Simple per-phone cooldown (per server instance). */
const lastSent = new Map<string, number>();
export function cooldownLeft(phone: string) {
  const t = lastSent.get(phone);
  return t ? Math.max(0, 30_000 - (Date.now() - t)) : 0;
}
export function markSent(phone: string) {
  lastSent.set(phone, Date.now());
}

/** Sends via 2Factor.in when TWOFACTOR_API_KEY is set. Returns false if no provider is configured. */
export async function sendSms(phone: string, code: string) {
  const key = process.env.TWOFACTOR_API_KEY;
  if (!key) return false;
  const tpl = process.env.TWOFACTOR_TEMPLATE ? `/${encodeURIComponent(process.env.TWOFACTOR_TEMPLATE)}` : '';
  const res = await fetch(`https://2factor.in/API/V1/${key}/SMS/+91${phone}/${code}${tpl}`);
  const body = await res.json().catch(() => ({}));
  if (!res.ok || body?.Status !== 'Success') throw new Error('SMS provider error');
  return true;
}
