import React, { useState } from 'react';
import {
  CheckCircle2,
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Loader2,
  Mail,
  MapPin,
  Send
} from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../data/portfolioData';
import { Panel, SectionHeader } from '../components/ui/Primitives';

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactScreen({
  onDownloadResume,
  onShowToast
}: {
  onDownloadResume: () => void;
  onShowToast: (msg: string) => void;
}) {
  const { personal, contact, resume } = PORTFOLIO_CONFIG;

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'info' | 'error'; text: string } | null>(
    null
  );

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim()) next.name = 'Name is required.';
    else if (name.trim().length < 2) next.name = 'Enter at least 2 characters.';

    if (!email.trim()) next.email = 'Email address is required.';
    else if (!EMAIL_RE.test(email.trim())) next.email = 'Enter a valid email address.';

    if (!subject.trim()) next.subject = 'Subject is required.';
    else if (subject.trim().length < 3) next.subject = 'Enter at least 3 characters.';

    if (!message.trim()) next.message = 'Message cannot be empty.';
    else if (message.trim().length < 10) next.message = 'Provide at least 10 characters.';

    return next;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validate();
    setErrors(validation);

    if (Object.keys(validation).length > 0) {
      setFeedback({ type: 'error', text: 'Please resolve the highlighted form fields.' });
      return;
    }

    setSubmitting(true);
    setFeedback(null);

    if (contact.formEndpoint) {
      try {
        const res = await fetch(contact.formEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim(),
            message: message.trim()
          })
        });
        if (!res.ok) throw new Error('Submission failed');
        setFeedback({
          type: 'success',
          text: `Thank you, ${name.trim()}. Your message has been submitted.`
        });
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
      } catch {
        setFeedback({
          type: 'error',
          text: 'Could not submit via the configured endpoint. Please use the direct email link.'
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    window.setTimeout(() => {
      setSubmitting(false);
      if (personal.email) {
        const mailto = `mailto:${encodeURIComponent(personal.email)}?subject=${encodeURIComponent(
          subject.trim()
        )}&body=${encodeURIComponent(
          `From: ${name.trim()} (${email.trim()})\n\n${message.trim()}`
        )}`;
        setFeedback({
          type: 'success',
          text: `Message validated. Opening your email client to send directly to ${personal.email} (static frontend mode).`
        });
        window.location.href = mailto;
      } else {
        setFeedback({
          type: 'info',
          text: 'All form fields validated cleanly. No backend or recipient email is configured yet—set personal.email or contact.formEndpoint in src/data/portfolioData.ts.'
        });
      }
    }, 350);
  };

  const openOrToast = (url: string, label: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
    } else {
      onShowToast(`${label} is pending configuration in src/data/portfolioData.ts.`);
    }
  };

  return (
    <div className="space-y-6">
      <SectionHeader
        eyebrow="Screen 10 // Connect"
        title="Contact Workspace"
        description={contact.invitation}
      />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Direct Channels & Resume */}
        <div className="space-y-4 lg:col-span-5">
          <Panel className="p-5 space-y-3">
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Direct Channels
            </h2>

            <button
              type="button"
              onClick={() =>
                personal.email
                  ? (window.location.href = `mailto:${personal.email}`)
                  : onShowToast('Configure personal.email in src/data/portfolioData.ts.')
              }
              className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left hover:border-[var(--accent-border)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Mail className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    Email
                  </div>
                  <div className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                    {personal.email || personal.emailPlaceholder}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
            </button>

            <button
              type="button"
              onClick={() => openOrToast(personal.linkedinUrl, 'LinkedIn URL')}
              className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left hover:border-[var(--accent-border)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Linkedin className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    LinkedIn
                  </div>
                  <div className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                    {personal.linkedinUrl || personal.linkedinHandlePlaceholder}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
            </button>

            <button
              type="button"
              onClick={() => openOrToast(personal.githubUrl, 'GitHub URL')}
              className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5 text-left hover:border-[var(--accent-border)] transition-colors"
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Github className="h-4 w-4" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                    GitHub
                  </div>
                  <div className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                    {personal.githubUrl || personal.githubHandlePlaceholder}
                  </div>
                </div>
              </div>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--text-secondary)]" />
            </button>

            <div className="flex items-center gap-3 rounded-xl border border-[var(--border)] bg-[var(--bg-elevated)] p-3.5">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[var(--accent-soft)] text-[var(--accent)]">
                <MapPin className="h-4 w-4" />
              </span>
              <div>
                <div className="font-mono text-[10px] uppercase text-[var(--text-secondary)]">
                  Location
                </div>
                <div className="text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                  {personal.location}
                </div>
              </div>
            </div>
          </Panel>

          {/* Resume Download Card */}
          <Panel className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
                Resume
              </h2>
              <span className="font-mono text-[10px] text-[var(--accent)]">
                {resume.available ? 'PDF Ready' : 'Awaiting Upload'}
              </span>
            </div>
            <p className="text-xs text-[var(--text-secondary)] leading-relaxed">
              {resume.available
                ? `Download ${resume.downloadFilename} directly.`
                : resume.lastUpdatedNote}
            </p>
            <button
              type="button"
              onClick={onDownloadResume}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-contrast)] hover:opacity-95"
            >
              <Download className="h-3.5 w-3.5" />
              Download Resume
            </button>
          </Panel>
        </div>

        {/* Validated Contact Form */}
        <Panel className="p-5 sm:p-6 lg:col-span-7">
          <h2 className="font-display text-base font-bold text-[var(--text-primary)] mb-4">
            Send a Message
          </h2>

          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="c-name"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Name <span className="text-[var(--accent)]">*</span>
                </label>
                <input
                  id="c-name"
                  type="text"
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                  }}
                  placeholder="Your full name"
                  aria-invalid={Boolean(errors.name)}
                  className={`h-10 w-full rounded-lg border bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none ${
                    errors.name
                      ? 'border-[var(--status-error)]'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {errors.name && (
                  <p role="alert" className="mt-1 text-xs text-[var(--status-error)]">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="c-email"
                  className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
                >
                  Email <span className="text-[var(--accent)]">*</span>
                </label>
                <input
                  id="c-email"
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
                  }}
                  placeholder="you@company.com"
                  aria-invalid={Boolean(errors.email)}
                  className={`h-10 w-full rounded-lg border bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none ${
                    errors.email
                      ? 'border-[var(--status-error)]'
                      : 'border-[var(--border)] focus:border-[var(--accent)]'
                  }`}
                />
                {errors.email && (
                  <p role="alert" className="mt-1 text-xs text-[var(--status-error)]">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label
                htmlFor="c-subject"
                className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
              >
                Subject <span className="text-[var(--accent)]">*</span>
              </label>
              <input
                id="c-subject"
                type="text"
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((prev) => ({ ...prev, subject: undefined }));
                }}
                placeholder="Internship opportunity, collaboration, or project inquiry"
                aria-invalid={Boolean(errors.subject)}
                className={`h-10 w-full rounded-lg border bg-[var(--bg-elevated)] px-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none ${
                  errors.subject
                    ? 'border-[var(--status-error)]'
                    : 'border-[var(--border)] focus:border-[var(--accent)]'
                }`}
              />
              {errors.subject && (
                <p role="alert" className="mt-1 text-xs text-[var(--status-error)]">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="c-message"
                className="block text-xs font-semibold text-[var(--text-primary)] mb-1.5"
              >
                Message <span className="text-[var(--accent)]">*</span>
              </label>
              <textarea
                id="c-message"
                rows={5}
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                }}
                placeholder="Write a brief message..."
                aria-invalid={Boolean(errors.message)}
                className={`w-full rounded-lg border bg-[var(--bg-elevated)] p-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:outline-none ${
                  errors.message
                    ? 'border-[var(--status-error)]'
                    : 'border-[var(--border)] focus:border-[var(--accent)]'
                }`}
              />
              {errors.message && (
                <p role="alert" className="mt-1 text-xs text-[var(--status-error)]">
                  {errors.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={submitting}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-contrast)] hover:opacity-95 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Validating...</span>
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </>
              )}
            </button>

            {feedback && (
              <div
                role="status"
                aria-live="polite"
                className={`flex items-start gap-2.5 rounded-xl border p-3.5 text-xs sm:text-sm ${
                  feedback.type === 'success'
                    ? 'border-[var(--accent-border)] bg-[var(--accent-soft)] text-[var(--text-primary)]'
                    : feedback.type === 'error'
                      ? 'border-[var(--status-error)] bg-[var(--status-error-bg)] text-[var(--text-primary)]'
                      : 'border-[var(--border-strong)] bg-[var(--bg-elevated)] text-[var(--text-primary)]'
                }`}
              >
                <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5 text-[var(--accent)]" />
                <span>{feedback.text}</span>
              </div>
            )}
          </form>
        </Panel>
      </div>
    </div>
  );
}
