import { FormEvent, useEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from '../components/BrandIcons';
import { SOCIAL_LINKS } from '../types';

const INQUIRY_TOPICS = [
  'Full-Time Role',
  'Internship',
  'Freelance Project',
  'Collaboration',
  'General Hello',
] as const;

export function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState<string>('Full-Time Role');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [lastSenderName, setLastSenderName] = useState('');
  const [lastMailtoHref, setLastMailtoHref] = useState('');
  const copyTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) {
        window.clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(SOCIAL_LINKS.email).catch(() => {});
    }
    setCopied(true);
    if (copyTimerRef.current !== null) {
      window.clearTimeout(copyTimerRef.current);
    }
    copyTimerRef.current = window.setTimeout(() => {
      setCopied(false);
    }, 2000);
  };

  const mailtoSubject = encodeURIComponent(
    `[${selectedTopic}] Inquiry from ${name.trim() || 'Portfolio Visitor'}`
  );
  const mailtoBody = encodeURIComponent(
    `${message.trim() || 'Hi Deep, I would like to connect regarding...'}\n\n— ${
      name.trim() || 'Visitor'
    }${email.trim() ? ` (${email.trim()})` : ''}`
  );
  const mailtoHref = `mailto:${SOCIAL_LINKS.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLastSenderName(name.trim());
    setLastMailtoHref(mailtoHref);
    setSubmitted(true);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <main className="flex-1 pt-24 relative overflow-x-clip">
      <section className="relative max-w-[1320px] mx-auto px-6 md:px-page-margin pt-10 pb-20 md:pt-14 md:pb-24">
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5 pb-14">
          <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 font-label text-label-md text-primary">
            <span
              className="w-2 h-2 rounded-full bg-status-online animate-pulse"
              aria-hidden="true"
            />
            <span>Open to Opportunities · Remote &amp; On-Site</span>
          </span>

          <h1 className="font-headline text-display-xl-mobile md:text-display-xl text-on-surface text-balance">
            Let&apos;s start a{' '}
            <span className="italic text-primary">conversation.</span>
          </h1>

          <p className="font-body text-body-lg text-on-surface-variant max-w-2xl text-pretty">
            Looking for a full-stack developer, intern, or collaborator? Pick a
            topic below to send a quick note, or connect directly through any
            channel.
          </p>
        </div>

        {/* Bento Layout: Left Channels + Right Interactive Composer */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Bento Channel Cards */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            {/* Email Card */}
            <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-6 flex flex-col gap-4 transition-colors hover:border-primary/40">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <span className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 text-primary inline-flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="font-label text-[11px] uppercase text-secondary block">
                      Direct Email
                    </span>
                    <span className="font-body text-body-sm text-on-surface-variant">
                      Fastest way to reach me
                    </span>
                  </div>
                </div>
              </div>

              <a
                href={`mailto:${SOCIAL_LINKS.email}`}
                className="font-title text-title-md text-on-surface hover:text-primary break-all transition-colors"
              >
                {SOCIAL_LINKS.email}
              </a>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <button
                  id="copy-email-btn"
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 rounded-full border border-outline-variant bg-surface px-4 py-2 font-label text-label-md text-on-surface hover:border-primary/50 hover:bg-surface-container-high transition-colors"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-tertiary" aria-hidden="true" />
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-secondary" aria-hidden="true" />
                  )}
                  <span id="copy-email-label">
                    {copied ? 'Copied!' : 'Copy Address'}
                  </span>
                </button>

                <a
                  href={`mailto:${SOCIAL_LINKS.email}`}
                  className="inline-flex items-center gap-1.5 rounded-full bg-surface-container-high border border-outline-variant px-4 py-2 font-label text-label-md text-primary hover:border-primary/50 transition-colors"
                >
                  <span>Open Mail</span>
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Phone + Location Split */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <a
                href={SOCIAL_LINKS.phoneHref}
                className="group bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex flex-col gap-3 transition-colors hover:border-primary/40"
              >
                <div className="flex items-center justify-between">
                  <span className="w-9 h-9 rounded-xl bg-secondary/10 border border-secondary/25 text-secondary inline-flex items-center justify-center">
                    <Phone className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-label text-[11px] uppercase text-on-surface-variant block">
                    Phone
                  </span>
                  <span className="font-title text-title-md text-on-surface tabular-nums group-hover:text-primary transition-colors">
                    {SOCIAL_LINKS.phone}
                  </span>
                </div>
              </a>

              <div className="bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex flex-col gap-3">
                <span className="w-9 h-9 rounded-xl bg-tertiary/10 border border-tertiary/25 text-tertiary inline-flex items-center justify-center">
                  <MapPin className="w-4 h-4" aria-hidden="true" />
                </span>
                <div>
                  <span className="font-label text-[11px] uppercase text-on-surface-variant block">
                    Location
                  </span>
                  <span className="font-title text-title-md text-on-surface">
                    Rajkot, Gujarat
                  </span>
                </div>
              </div>
            </div>

            {/* Social Cards: GitHub & LinkedIn */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors hover:border-primary/50"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-surface-container-high border border-outline-variant text-on-surface inline-flex items-center justify-center group-hover:text-primary transition-colors">
                    <GitHubIcon className="w-5 h-5" />
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-variant group-hover:text-primary transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-title text-title-md text-on-surface block group-hover:text-primary transition-colors">
                    GitHub
                  </span>
                  <span className="font-label text-[12px] text-on-surface-variant">
                    @Deep-AI07
                  </span>
                </div>
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-surface-container-low border border-outline-variant rounded-2xl p-5 flex flex-col justify-between gap-4 transition-colors hover:border-secondary/60"
              >
                <div className="flex items-center justify-between">
                  <span className="w-10 h-10 rounded-xl bg-secondary/15 border border-secondary/30 text-secondary inline-flex items-center justify-center">
                    <LinkedInIcon className="w-5 h-5" />
                  </span>
                  <ArrowUpRight
                    className="w-4 h-4 text-on-surface-variant group-hover:text-secondary transition-colors"
                    aria-hidden="true"
                  />
                </div>
                <div>
                  <span className="font-title text-title-md text-on-surface block group-hover:text-secondary transition-colors">
                    LinkedIn
                  </span>
                  <span className="font-label text-[12px] text-on-surface-variant">
                    in/deep-khandhar
                  </span>
                </div>
              </a>
            </div>
          </div>

          {/* Right Interactive Message Composer */}
          <div className="lg:col-span-7 bg-surface-container-low border border-outline-variant rounded-2xl p-6 md:p-10 flex flex-col justify-between">
            {submitted ? (
              <div
                id="form-feedback"
                role="status"
                className="my-auto py-8 flex flex-col items-center text-center gap-5"
              >
                <span className="w-14 h-14 rounded-2xl bg-tertiary/15 border border-tertiary/30 text-tertiary inline-flex items-center justify-center">
                  <CheckCircle2 className="w-7 h-7" aria-hidden="true" />
                </span>
                <div className="flex flex-col gap-2 max-w-md">
                  <h2 className="font-headline text-headline-lg text-on-surface">
                    Note received{lastSenderName ? `, ${lastSenderName}` : ''}.
                  </h2>
                  <p className="font-body text-body-md text-on-surface-variant">
                    Thanks for reaching out about{' '}
                    <span className="text-primary font-medium">
                      {selectedTopic}
                    </span>
                    . For urgent follow-ups, you can also email{' '}
                    <a
                      href={`mailto:${SOCIAL_LINKS.email}`}
                      className="text-primary underline underline-offset-4"
                    >
                      {SOCIAL_LINKS.email}
                    </a>
                    .
                  </p>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                  {lastMailtoHref && (
                    <a
                      href={lastMailtoHref}
                      className="inline-flex items-center gap-2 rounded-full bg-primary text-on-primary px-5 py-2.5 font-body text-label-lg font-semibold hover:bg-primary-container transition-colors"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => setSubmitted(false)}
                    className="rounded-full border border-outline px-5 py-2.5 font-body text-label-lg text-on-surface hover:bg-surface-container-high transition-colors"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className="flex flex-col gap-2 mb-6">
                  <div className="inline-flex items-center gap-2 font-label text-label-md uppercase text-secondary">
                    <Sparkles className="w-4 h-4" aria-hidden="true" />
                    <span>Message Composer</span>
                  </div>
                  <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-on-surface">
                    Tell me what you&apos;re building
                  </h2>
                </div>

                {/* Topic Selector Pills */}
                <div className="flex flex-col gap-2.5 mb-6">
                  <span className="font-label text-[11px] uppercase text-on-surface-variant">
                    Select a Topic
                  </span>
                  <div
                    role="group"
                    aria-label="Select inquiry topic"
                    className="flex flex-wrap gap-2"
                  >
                    {INQUIRY_TOPICS.map((topic) => {
                      const active = selectedTopic === topic;
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-full px-4 py-1.5 font-label text-label-md transition-all border ${
                            active
                              ? 'bg-primary text-on-primary border-primary font-semibold'
                              : 'bg-surface border-outline-variant text-on-surface-variant hover:text-on-surface hover:border-outline'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <form
                  id="contact-form"
                  onSubmit={handleSubmit}
                  className="flex flex-col gap-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="sender-name"
                        className="font-label text-[11px] uppercase text-on-surface"
                      >
                        Your Name
                      </label>
                      <input
                        id="sender-name"
                        name="name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>

                    <div className="flex flex-col gap-2">
                      <label
                        htmlFor="sender-email"
                        className="font-label text-[11px] uppercase text-on-surface"
                      >
                        Email Address
                      </label>
                      <input
                        id="sender-email"
                        name="email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-2">
                    <label
                      htmlFor="sender-message"
                      className="font-label text-[11px] uppercase text-on-surface"
                    >
                      Message
                    </label>
                    <textarea
                      id="sender-message"
                      name="message"
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share details about the role, project timeline, or idea..."
                      className="w-full rounded-xl border border-outline-variant bg-surface px-4 py-3 font-body text-body-md text-on-surface placeholder:text-on-surface-variant/60 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                    <button
                      type="submit"
                      className="inline-flex items-center justify-center gap-2 rounded-full bg-primary text-on-primary px-7 py-3.5 font-body text-label-lg font-semibold transition-colors duration-state-change hover:bg-primary-container whitespace-nowrap shrink-0"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" aria-hidden="true" />
                    </button>

                    <a
                      href={mailtoHref}
                      className="inline-flex items-center gap-2 rounded-full border border-outline-variant bg-surface px-5 py-3 font-body text-label-md text-on-surface-variant hover:text-primary hover:border-primary/50 transition-colors whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email Client</span>
                    </a>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
