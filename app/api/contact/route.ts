import { NextRequest, NextResponse } from 'next/server';
import { metric } from '@vercel/functions';

interface ContactPayload {
  name?: unknown;
  email?: unknown;
  message?: unknown;
  companyWebsite?: unknown; // honeypot
}

const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000; // 10 minutes
const RATE_LIMIT_MAX_REQUESTS = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function getClientIp(req: NextRequest): string {
  const forwarded = req.headers.get('x-forwarded-for');
  if (forwarded) {
    return forwarded.split(',')[0].trim();
  }
  return req.headers.get('x-real-ip') || 'local';
}

function checkRateLimit(ip: string): boolean {
  const now = Date.now();
  // Prune expired keys periodically to keep memory bounded
  if (rateLimitStore.size > 500) {
    for (const [key, entry] of rateLimitStore.entries()) {
      if (entry.resetAt <= now) rateLimitStore.delete(key);
    }
  }
  const existing = rateLimitStore.get(ip);
  if (!existing || existing.resetAt <= now) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return true;
  }
  if (existing.count >= RATE_LIMIT_MAX_REQUESTS) {
    return false;
  }
  existing.count += 1;
  return true;
}

function sanitizeText(value: string): string {
  return value.replace(/[\u0000-\u001F\u007F]/g, ' ').trim();
}

export async function POST(req: NextRequest) {
  const startedAt = performance.now();

  try {
    const ip = getClientIp(req);
    if (!checkRateLimit(ip)) {
      metric('contact.submitted', 1, { outcome: 'rate_limited' });
      return NextResponse.json(
        { error: 'Too many requests. Please wait a few minutes before trying again.' },
        { status: 429 }
      );
    }

    const body = (await req.json()) as ContactPayload;

    // Honeypot check: silently succeed without forwarding if bot filled hidden field
    if (typeof body.companyWebsite === 'string' && body.companyWebsite.trim().length > 0) {
      metric('contact.submitted', 1, { outcome: 'filtered' });
      return NextResponse.json({
        ok: true,
        mode: 'delivered',
        message: 'Thank you for reaching out.',
      });
    }

    const name = typeof body.name === 'string' ? sanitizeText(body.name) : '';
    const email = typeof body.email === 'string' ? sanitizeText(body.email) : '';
    const message = typeof body.message === 'string' ? body.message.trim() : '';

    if (name.length < 2 || name.length > 80) {
      metric('contact.submitted', 1, { outcome: 'validation_error' });
      return NextResponse.json(
        { error: 'Please enter your name (2 to 80 characters).' },
        { status: 400 }
      );
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!emailRegex.test(email) || email.length > 160) {
      metric('contact.submitted', 1, { outcome: 'validation_error' });
      return NextResponse.json(
        { error: 'Please provide a valid email address.' },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 2000) {
      metric('contact.submitted', 1, { outcome: 'validation_error' });
      return NextResponse.json(
        { error: 'Please include a message between 10 and 2000 characters.' },
        { status: 400 }
      );
    }

    const recipientEmail = process.env.CONTACT_TO_EMAIL || 'dinkarsamyal@gmail.com';
    const resendApiKey = process.env.RESEND_API_KEY;
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;

    if (resendApiKey) {
      const fromEmail =
        process.env.CONTACT_FROM_EMAIL || 'Portfolio Inquiry <onboarding@resend.dev>';

      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [recipientEmail],
          reply_to: email,
          subject: `Portfolio Inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        metric('contact.submitted', 1, { outcome: 'provider_error' });
        return NextResponse.json(
          {
            error:
              'Unable to deliver your message right now. Please email dinkarsamyal@gmail.com directly.',
          },
          { status: 502 }
        );
      }

      metric('contact.submitted', 1, { outcome: 'delivered', provider: 'resend' });
      return NextResponse.json({
        ok: true,
        mode: 'delivered',
        message: 'Your message has been delivered to Dinkar Samyal.',
      });
    }

    if (webhookUrl) {
      const hookRes = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'dinkar-samyal-portfolio',
          name,
          email,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!hookRes.ok) {
        metric('contact.submitted', 1, { outcome: 'provider_error' });
        return NextResponse.json(
          {
            error:
              'Unable to route inquiry right now. Please email dinkarsamyal@gmail.com directly.',
          },
          { status: 502 }
        );
      }

      metric('contact.submitted', 1, { outcome: 'delivered', provider: 'webhook' });
      return NextResponse.json({
        ok: true,
        mode: 'delivered',
        message: 'Your message has been delivered to Dinkar Samyal.',
      });
    }

    // No external email key configured in environment yet: validate & log safely server-side
    if (process.env.NODE_ENV !== 'production') {
      console.info('[Contact Preview Submission]', {
        name,
        email,
        messageLength: message.length,
        receivedAt: new Date().toISOString(),
      });
    }

    const mailtoHref = `mailto:${recipientEmail}?subject=${encodeURIComponent(
      `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)}`;

    metric('contact.submitted', 1, { outcome: 'preview_validated' });
    return NextResponse.json({
      ok: true,
      mode: 'preview',
      mailtoHref,
      message:
        'Your inquiry passed server validation. Email relay is not configured in this environment yet — you can send it immediately via your email client below.',
    });
  } catch {
    metric('contact.submitted', 1, { outcome: 'error' });
    return NextResponse.json(
      { error: 'Invalid request payload. Please verify all fields and try again.' },
      { status: 400 }
    );
  } finally {
    metric('contact.duration_ms', performance.now() - startedAt);
  }
}
