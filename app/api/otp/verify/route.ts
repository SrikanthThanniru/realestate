import { NextResponse } from 'next/server';
import { check, normalizePhone } from '../lib';

export async function POST(req: Request) {
  const { phone: raw, code, token } = await req.json().catch(() => ({}));
  const phone = normalizePhone(raw);
  if (!phone || typeof code !== 'string' || typeof token !== 'string' || !/^\d{6}$/.test(code)) {
    return NextResponse.json({ ok: false, error: 'Enter the 6-digit OTP.' }, { status: 400 });
  }
  if (!check(phone, code, token)) {
    return NextResponse.json({ ok: false, error: 'Incorrect or expired OTP.' }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
