'use client';

import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { contactCopy, siteConfig } from '@/lib/data/portfolio';
import { LinkedInIcon } from '@/components/ui/LinkedInIcon';
import { MagneticWrapper } from '@/components/ui/MagneticButton';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [companyWebsite, setCompanyWebsite] = useState(''); // honeypot
  const [status, setStatus] = useState<FormStatus>('idle');
  const [feedback, setFeedback] = useState('');
  const [mailtoFallback, setMailtoFallback] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFeedback('');
    setMailtoFallback(null);

    if (name.trim().length < 2) {
      setStatus('error');
      setFeedback('Please enter your name (at least 2 characters).');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    if (message.trim().length < 10) {
      setStatus('error');
      setFeedback('Please share a message of at least 10 characters.');
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          companyWebsite,
        }),
      });

      const data = (await response.json()) as {
        ok?: boolean;
        mode?: 'delivered' | 'preview';
        message?: string;
        error?: string;
        mailtoHref?: string;
      };

      if (!response.ok || !data.ok) {
        setStatus('error');
        setFeedback(
          data.error ||
            'Something went wrong sending your message. Please try emailing directly.'
        );
        return;
      }

      setStatus('success');
      setFeedback(
        data.message || 'Thank you! Your message has been received.'
      );
      if (data.mode === 'preview' && data.mailtoHref) {
        setMailtoFallback(data.mailtoHref);
      }
      setName('');
      setEmail('');
      setMessage('');
    } catch {
      setStatus('error');
      setFeedback(
        'Network error while sending your message. Please try emailing directly.'
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-slate-800/70 bg-[#050916] py-24 sm:py-32"
    >
      <div
        className="pointer-events-none absolute -bottom-24 left-1/4 h-[440px] w-[440px] rounded-full bg-blue-600/10 blur-[140px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Editorial Contact Details */}
          <div className="lg:col-span-5">
            <p className="font-mono-tabular text-xs tracking-[0.26em] text-cyan-400 uppercase">
              {contactCopy.eyebrow}
            </p>
            <h2 className="font-display mt-4 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:leading-[1.08]">
              {contactCopy.headline}
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-300">
              {contactCopy.supportingText}
            </p>

            {/* Direct Contact Cards */}
            <div className="mt-10 space-y-3.5">
              <div className="glass-panel flex items-center gap-4 rounded-2xl p-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-cyan-300">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                    Location
                  </p>
                  <p className="text-sm font-medium text-white">{siteConfig.location}</p>
                </div>
              </div>

              <a
                href={`mailto:${siteConfig.email}`}
                className="glass-panel group flex items-center gap-4 rounded-2xl p-4 transition hover:border-cyan-400/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-cyan-300 transition group-hover:border-cyan-400/60">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                    Email
                  </p>
                  <p className="truncate text-sm font-medium text-white group-hover:text-cyan-300">
                    {siteConfig.email}
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.phoneHref}
                className="glass-panel group flex items-center gap-4 rounded-2xl p-4 transition hover:border-blue-400/50"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-300 transition group-hover:border-blue-400/60">
                  <Phone className="h-5 w-5" />
                </span>
                <div>
                  <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                    Phone
                  </p>
                  <p className="font-mono-tabular text-sm font-medium text-white group-hover:text-blue-300">
                    {siteConfig.phone}
                  </p>
                </div>
              </a>

              <a
                href={siteConfig.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Connect with Dinkar Samyal on LinkedIn (opens in a new tab)"
                className="glass-panel group flex items-center justify-between rounded-2xl p-4 transition hover:border-cyan-400/50"
              >
                <div className="flex items-center gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-blue-400 transition group-hover:scale-105 group-hover:text-cyan-300">
                    <LinkedInIcon className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-mono-tabular text-[11px] tracking-[0.16em] text-slate-400 uppercase">
                      LinkedIn Profile
                    </p>
                    <p className="text-sm font-medium text-white group-hover:text-cyan-300">
                      Dinkar Samyal
                    </p>
                  </div>
                </div>
                <span className="font-mono-tabular text-xs text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-cyan-300">
                  Connect →
                </span>
              </a>
            </div>
          </div>

          {/* Right Functional Contact Form */}
          <div className="lg:col-span-7">
            <div className="glass-panel rounded-3xl p-6 sm:p-9 lg:p-10">
              <div className="mb-7 flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
                    Send a Direct Message
                  </h3>
                  <p className="mt-1 text-xs text-slate-400">
                    Messages are validated securely via server-side API route.
                  </p>
                </div>
                <span className="font-mono-tabular hidden rounded-full border border-slate-700/80 bg-slate-900/75 px-3 py-1 text-[11px] text-slate-300 sm:inline-block">
                  {siteConfig.name}
                </span>
              </div>

              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="sr-only" aria-hidden="true">
                  <label htmlFor="companyWebsite">Company Website</label>
                  <input
                    id="companyWebsite"
                    name="companyWebsite"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={companyWebsite}
                    onChange={(e) => setCompanyWebsite(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono-tabular mb-2 block text-xs tracking-[0.14em] text-slate-300 uppercase"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      minLength={2}
                      maxLength={80}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter Name"
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-cyan-400 focus:outline-none sm:text-sm"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono-tabular mb-2 block text-xs tracking-[0.14em] text-slate-300 uppercase"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@company.com"
                      className="w-full rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-cyan-400 focus:outline-none sm:text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono-tabular mb-2 block text-xs tracking-[0.14em] text-slate-300 uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    minLength={10}
                    maxLength={2000}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share details on financial analysis, FP&A collaboration, or inquiries..."
                    className="w-full resize-y rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-3 text-base text-white placeholder:text-slate-500 transition focus:border-cyan-400 focus:outline-none sm:text-sm"
                  />
                </div>

                {/* Status Banner */}
                {status === 'error' && feedback && (
                  <div
                    role="alert"
                    className="flex items-start gap-3 rounded-xl border border-rose-500/40 bg-rose-950/35 px-4 py-3 text-sm text-rose-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === 'success' && feedback && (
                  <div
                    role="status"
                    className="space-y-3 rounded-xl border border-emerald-500/40 bg-emerald-950/30 px-4 py-3.5 text-sm text-emerald-200"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                      <span>{feedback}</span>
                    </div>
                    {mailtoFallback && (
                      <a
                        href={mailtoFallback}
                        className="inline-flex items-center gap-2 rounded-lg border border-emerald-400/40 bg-emerald-500/15 px-3 py-1.5 text-xs font-medium text-emerald-100 transition hover:bg-emerald-500/25"
                      >
                        <Mail className="h-3.5 w-3.5" />
                        Open Pre-filled Email to {siteConfig.email}
                      </a>
                    )}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticWrapper>
                    <button
                      type="submit"
                      disabled={status === 'submitting'}
                      className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-blue-600 to-blue-500 px-7 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_-8px_rgba(37,99,235,0.65)] transition hover:from-blue-500 hover:to-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
                    >
                      {status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Sending Message...</span>
                        </>
                      ) : (
                        <>
                          <span>Send Message</span>
                          <Send className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </MagneticWrapper>

                  <p className="text-xs text-slate-500">
                    Direct fallback:{' '}
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="text-slate-300 underline decoration-slate-600 underline-offset-4 hover:text-cyan-300"
                    >
                      {siteConfig.email}
                    </a>
                  </p>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
