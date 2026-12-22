import { FormEvent, useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, Send } from 'lucide-react';
import { ProfileData, SiteSettings } from '../types/portfolio';
import { sanitizeExternalUrl, validateContactForm } from '../utils/validation';
import { Reveal } from '../components/Reveal';
import { MagneticButton } from '../components/MagneticButton';

interface ContactSectionProps {
  profile: ProfileData;
  settings: SiteSettings;
  onSubmitMessage: (msg: {
    name: string;
    email: string;
    subject: string;
    message: string;
  }) => { ok: boolean; error?: string };
}

export function ContactSection({
  profile,
  settings,
  onSubmitMessage,
}: ContactSectionProps) {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<
    Partial<Record<'name' | 'email' | 'subject' | 'message', string>>
  >({});
  const [submitState, setSubmitState] = useState<'idle' | 'saved' | 'error'>('idle');
  const [submitError, setSubmitError] = useState('');

  const safeGithub = sanitizeExternalUrl(profile.githubUrl);
  const safeLinkedin = sanitizeExternalUrl(profile.linkedinUrl);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitError('');

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      setSubmitState('idle');
      return;
    }

    setErrors({});
    const result = onSubmitMessage({
      name: form.name.trim(),
      email: form.email.trim(),
      subject: form.subject.trim(),
      message: form.message.trim(),
    });

    if (!result.ok) {
      setSubmitState('error');
      setSubmitError(result.error ?? 'Could not save message.');
      return;
    }

    setSubmitState('saved');
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  const mailtoHref = `mailto:${encodeURIComponent(profile.email)}`;

  return (
    <section id="contact" className="py-24 md:py-36 hairline-t bg-canvas-alt">
      <div className="max-w-[1440px] mx-auto px-6 md:px-12">
        <Reveal>
          <span className="font-mono-tech text-xs tracking-[0.14em] uppercase text-accent block mb-5">
            06 — Contact
          </span>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          <div className="lg:col-span-5">
            <Reveal>
              <h2
                className="font-display text-[clamp(2.5rem,5.2vw,4.8rem)] leading-[1.02] tracking-[-0.02em] text-primary"
                style={{ textWrap: 'balance' }}
              >
                {settings.contactHeading}
              </h2>
              <p className="mt-6 text-base leading-relaxed text-secondary max-w-[42ch]">
                {settings.contactSubtext}
              </p>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="mt-12 divide-subtle hairline-t hairline-b">
                <a
                  href={mailtoHref}
                  className="flex items-center justify-between gap-4 py-5 group"
                >
                  <div className="min-w-0">
                    <span className="text-xs text-muted block mb-1">Email</span>
                    <span className="text-sm md:text-base text-primary group-hover:text-accent transition-colors break-all">
                      {profile.email}
                    </span>
                  </div>
                  <Mail className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
                </a>

                {safeGithub && (
                  <a
                    href={safeGithub}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-5 group"
                  >
                    <div className="min-w-0">
                      <span className="text-xs text-muted block mb-1">GitHub</span>
                      <span className="text-sm md:text-base text-primary group-hover:text-accent transition-colors truncate block">
                        {safeGithub.replace(/^https?:\/\//, '')}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
                  </a>
                )}

                {safeLinkedin && (
                  <a
                    href={safeLinkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between gap-4 py-5 group"
                  >
                    <div className="min-w-0">
                      <span className="text-xs text-muted block mb-1">LinkedIn</span>
                      <span className="text-sm md:text-base text-primary group-hover:text-accent transition-colors truncate block">
                        {safeLinkedin.replace(/^https?:\/\//, '')}
                      </span>
                    </div>
                    <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
                  </a>
                )}

                {settings.customSocialLinks
                  .filter((l) => Boolean(sanitizeExternalUrl(l.url)))
                  .map((link) => (
                    <a
                      key={link.id}
                      href={sanitizeExternalUrl(link.url)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-5 group"
                    >
                      <div className="min-w-0">
                        <span className="text-xs text-muted block mb-1">
                          {link.label}
                        </span>
                        <span className="text-sm md:text-base text-primary group-hover:text-accent transition-colors truncate block">
                          {link.url.replace(/^https?:\/\//, '')}
                        </span>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-muted group-hover:text-accent transition-colors shrink-0" />
                    </a>
                  ))}
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.12}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="bg-surface border border-subtle p-7 md:p-11 space-y-7"
              >
                <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-secondary mb-2"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={form.name}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, name: e.target.value }));
                        setSubmitState('idle');
                      }}
                      placeholder="Full name"
                      className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors"
                    />
                    {errors.name && (
                      <p className="mt-2 text-xs text-accent">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-secondary mb-2"
                    >
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, email: e.target.value }));
                        setSubmitState('idle');
                      }}
                      placeholder="you@example.com"
                      className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors"
                    />
                    {errors.email && (
                      <p className="mt-2 text-xs text-accent">{errors.email}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block text-xs font-medium text-secondary mb-2"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    type="text"
                    value={form.subject}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, subject: e.target.value }));
                      setSubmitState('idle');
                    }}
                    placeholder="Project idea, collaboration, or hello"
                    className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none transition-colors"
                  />
                  {errors.subject && (
                    <p className="mt-2 text-xs text-accent">{errors.subject}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-secondary mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={form.message}
                    onChange={(e) => {
                      setForm((p) => ({ ...p, message: e.target.value }));
                      setSubmitState('idle');
                    }}
                    placeholder="Tell me a little about what you're thinking..."
                    className="w-full bg-transparent border-b border-strong focus:border-accent py-3 text-sm text-primary placeholder:text-muted focus:outline-none resize-y transition-colors"
                  />
                  {errors.message && (
                    <p className="mt-2 text-xs text-accent">{errors.message}</p>
                  )}
                </div>

                {submitState === 'saved' && (
                  <div className="flex items-start gap-3 p-4 bg-canvas-alt border border-subtle">
                    <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
                    <div className="text-xs leading-relaxed text-primary">
                      <p className="font-medium">
                        Saved to the local inbox on this device.
                      </p>
                      <p className="text-secondary mt-1">
                        For direct delivery to {profile.email}, you can also use{' '}
                        <a href={mailtoHref} className="text-accent underline">
                          Open Email Client
                        </a>
                        .
                      </p>
                    </div>
                  </div>
                )}

                {submitState === 'error' && (
                  <p className="text-xs text-accent">{submitError}</p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                  <MagneticButton
                    type="submit"
                    className="inline-flex items-center gap-3 px-7 py-3.5 bg-accent text-sm font-medium hover:opacity-90 transition-opacity whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <span>Send Message</span>
                    <Send className="w-4 h-4" />
                  </MagneticButton>

                  <a
                    href={mailtoHref}
                    className="text-xs text-secondary hover:text-primary transition-colors editorial-underline whitespace-nowrap shrink-0"
                  >
                    Open Email Client Instead
                  </a>
                </div>
              </form>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
