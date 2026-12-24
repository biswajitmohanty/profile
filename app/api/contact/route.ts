import { NextRequest, NextResponse } from 'next/server';
import nodemailer from 'nodemailer';
import { showContactForm } from '@/data/portfolio';

const limits = { name: 100, email: 200, subject: 150, message: 5000 };

export async function POST(req: NextRequest) {
  if (!showContactForm) return NextResponse.json({ error: 'Not found.' }, { status: 404 });

  const origin = req.headers.get('origin');
  const sameOrigin = origin && URL.canParse(origin) && new URL(origin).host === req.headers.get('host');
  if (!sameOrigin || !req.headers.get('content-type')?.startsWith('application/json')) {
    return NextResponse.json({ error: 'Not allowed.' }, { status: 403 });
  }

  const body = await req.json().catch(() => null);
  if (body?.website) return NextResponse.json({ success: true });

  const valid = Object.entries(limits).every(([key, max]) => {
    const value = body?.[key];
    return typeof value === 'string' && value.trim() && value.length <= max;
  });
  if (!valid || !/^[^\s@,<>]+@[^\s@,<>]+\.[^\s@,<>]+$/.test(body.email)) {
    return NextResponse.json({ error: 'Fill in every field and use a full email address.' }, { status: 400 });
  }

  const user = process.env.GMAIL_USER;
  const pass = process.env.GMAIL_APP_PASSWORD;
  if (!user || !pass) {
    return NextResponse.json({ error: 'Email service not configured.' }, { status: 500 });
  }

  const { name, email, subject, message } = body;
  try {
    await nodemailer.createTransport({ service: 'gmail', auth: { user, pass } }).sendMail({
      from: { name: 'Portfolio contact', address: user },
      to: user,
      replyTo: email,
      subject: `[Portfolio] ${subject} (from ${name})`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
    });
  } catch (error) {
    console.error('Contact email failed', error);
    return NextResponse.json({ error: 'The message could not be sent.' }, { status: 502 });
  }

  return NextResponse.json({ success: true });
}
