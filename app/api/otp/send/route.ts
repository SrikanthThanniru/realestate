import { NextResponse } from 'next/server';
import { cooldownLeft, issue, markSent, normalizePhone, sendSms } from '../lib';

export async function POST(req: Request) {
  const { phone: raw } = await req.json().catch(() => ({}));
  const phone = normalizePhone(raw);
  if (!phone) return NextResponse.json({ error: 'Enter a valid 10-digit mobile number.' }, { status: 400 });

  const wait = cooldownLeft(phone);
  if (wait) return NextResponse.json({ error: `Please wait ${Math.ceil(wait / 1000)}s before requesting again.` }, { status: 429 });

  const { code, token } = issue(phone);
  try {
    const sent = await sendSms(phone, code);
    markSent(phone);
    if (!sent) {
      if (process.env.NODE_ENV === 'production') {
        return NextResponse.json({ error: 'OTP service is not configured.' }, { status: 503 });
      }
      console.log(`[otp] dev mode — OTP for ${phone}: ${code}`);
      return NextResponse.json({ token, devCode: code });
    }
    return NextResponse.json({ token });
  } catch {
    return NextResponse.json({ error: 'Could not send OTP. Please try again.' }, { status: 502 });
  }
}
