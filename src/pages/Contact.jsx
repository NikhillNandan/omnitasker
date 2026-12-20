import { useState } from 'react'
import { Link } from 'react-router-dom'
import SEO from '../components/layout/SEO'
import Button from '../components/ui/Button'
import {
  Mail,
  Send,
  CheckCircle2,
  Clock,
  Copy,
  Check,
  AlertCircle,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react'
import { checkRateLimit } from '../utils/rateLimiter'

const SUPPORT_EMAIL = 'omnitasker98@gmail.com'

export default function Contact() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState('')
  const [message, setMessage] = useState('')
  const [submitting, setSubmitting] = useState(false)
  const [sent, setSent] = useState(false)
  const [error, setError] = useState('')
  const [sendFailedFallback, setSendFailedFallback] = useState(false)
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SUPPORT_EMAIL)
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard API unavailable
    }
  }

  const mailtoUrl = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
    subject.trim() || `OmniTasker Inquiry from ${name.trim() || 'User'}`
  )}&body=${encodeURIComponent(
    `Name: ${name.trim()}\nEmail: ${email.trim()}\n\nMessage:\n${message.trim()}`
  )}`

  const handleSubmit = async (e) => {
    e.preventDefault()

    const trimmedName = name.trim()
    const trimmedEmail = email.trim()
    const trimmedMessage = message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill in your name, email address, and message.')
      return
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address so we can reply.')
      return
    }

    const rl = checkRateLimit('contactSubmit', 3, 60_000)
    if (!rl.allowed) {
      setError(`Too many requests. Please wait ${rl.waitMs} seconds before trying again.`)
      return
    }

    setSubmitting(true)
    setError('')
    setSendFailedFallback(false)

    try {
      const accessKey =
        import.meta.env.VITE_WEB3FORMS_KEY || '2f974ec7-9eb3-4df4-8d9e-e316d8cf01b9'

      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name: trimmedName,
          email: trimmedEmail,
          subject: subject.trim() || `OmniTasker Inquiry from ${trimmedName}`,
          message: trimmedMessage,
          from_name: 'OmniTasker Contact Form',
          replyto: trimmedEmail,
        }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setSent(true)
      } else {
        setSendFailedFallback(true)
        setError(
          data.message ||
            'We could not submit the form automatically right now. Please send your message directly using the email button below.'
        )
      }
    } catch {
      setSendFailedFallback(true)
      setError(
        'Network error while sending the form. Please click "Open in Mail App" below or email omnitasker98@gmail.com directly.'
      )
    } finally {
      setSubmitting(false)
    }
  }

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: 'Contact OmniTasker',
      url: 'https://omnitasker.co.in/contact',
      description: 'Contact the OmniTasker Team via form or email at omnitasker98@gmail.com.',
      inLanguage: 'en-IN',
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://omnitasker.co.in/' },
        { '@type': 'ListItem', position: 2, name: 'Contact', item: 'https://omnitasker.co.in/contact' },
      ],
    },
  ]

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in text-slate-300">
      <SEO
        title="Contact OmniTasker – Support, Bug Reports & Suggestions"
        description="Get in touch with the OmniTasker Team for technical help, exam notice corrections, feedback, or partnership inquiries at omnitasker98@gmail.com."
        canonicalPath="/contact"
        schema={schemas}
      />

      <header className="space-y-4 mb-10 text-center sm:text-left">
        <div className="inline-flex w-12 h-12 rounded-2xl bg-brand-500/15 border border-brand-500/30 items-center justify-center text-brand-400 shadow-lg">
          <Mail className="w-6 h-6" />
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-extrabold text-slate-100 tracking-tight">
          Contact <span className="gradient-text">OmniTasker</span>
        </h1>
        <p className="text-slate-400 text-sm sm:text-base max-w-2xl leading-relaxed">
          Have a bug to report, spotted an updated exam notification rule, or want to suggest a new free utility? Send us a message below or email us directly at{' '}
          <a href={`mailto:${SUPPORT_EMAIL}`} className="text-brand-300 hover:underline font-mono">
            {SUPPORT_EMAIL}
          </a>.
        </p>
      </header>

      <div className="grid md:grid-cols-12 gap-8">
        {/* Form */}
        <div className="md:col-span-7 glass-card p-6 sm:p-8 border border-white/10">
          {sent ? (
            <div className="text-center py-10 space-y-4 animate-fade-in">
              <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400 shadow-lg">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h2 className="font-display font-bold text-xl text-slate-100">
                Thank you — your message was sent
              </h2>
              <p className="text-xs sm:text-sm text-slate-400 max-w-sm mx-auto leading-relaxed">
                We received your inquiry and will reply to{' '}
                <strong className="text-slate-200">{email}</strong> usually within 24–48 business hours.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSent(false)
                  setMessage('')
                  setSubject('')
                }}
                className="text-xs text-brand-400 hover:underline font-semibold px-4 py-2 cursor-pointer"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <div>
                <label htmlFor="contact-name" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Your Name <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-name"
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Rohan Sharma"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-email" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Your Email Address <span className="text-rose-400">*</span>
                </label>
                <input
                  id="contact-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="e.g. rohan@example.com"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                  required
                />
              </div>

              <div>
                <label htmlFor="contact-subject" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="e.g. Bug report / Exam preset update / Suggestion"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="text-xs font-semibold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  id="contact-message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  rows={5}
                  placeholder="Describe the tool, browser, or suggestion clearly (please do not paste personal ID numbers)."
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/90 border border-white/15 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 resize-y transition-all"
                  required
                />
              </div>

              {error && (
                <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-200 text-xs space-y-2">
                  <div className="flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                    <span>{error}</span>
                  </div>
                  {sendFailedFallback && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/15 text-slate-100 font-semibold transition-colors"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Open pre-filled message in Mail App</span>
                    </a>
                  )}
                </div>
              )}

              <Button
                type="submit"
                disabled={submitting}
                loading={submitting}
                className="w-full justify-center py-3 font-bold"
              >
                <Send className="w-4 h-4 mr-2" />
                <span>{submitting ? 'Sending Message…' : 'Send Message'}</span>
              </Button>
            </form>
          )}
        </div>

        {/* Sidebar Info */}
        <aside className="md:col-span-5 space-y-5">
          <div className="glass-card p-6 space-y-4 border border-white/10">
            <h2 className="font-display font-bold text-slate-100 text-base flex items-center gap-2">
              <Mail className="w-4 h-4 text-brand-400" />
              <span>Direct Email Support</span>
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Prefer emailing directly from Gmail or your phone’s mail app? Write to us at:
            </p>
            <div className="p-3 rounded-xl bg-white/5 border border-white/10 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <a
                  href={`mailto:${SUPPORT_EMAIL}`}
                  className="text-xs sm:text-sm text-brand-300 font-mono hover:underline break-all"
                >
                  {SUPPORT_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy support email address"
                  className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all shrink-0 cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
              {copied && (
                <span className="text-[11px] text-emerald-400 block font-medium">
                  Copied to clipboard
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-400">
              <Clock className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>Typical reply window: 24–48 hours (Mon–Sat, IST)</span>
            </div>
          </div>

          <div className="glass-card p-6 space-y-3 border border-white/10">
            <div className="flex items-center gap-2 text-emerald-400 font-semibold text-xs uppercase tracking-wider">
              <ShieldCheck className="w-4 h-4" />
              <span>Privacy Reminder</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Because OmniTasker tools run locally in your browser, we do not have access to your files or conversion history. When reporting a bug, please describe your file type and browser version—never attach private Aadhaar, PAN, marksheets, or signatures.
            </p>
            <p className="text-xs text-slate-400">
              Read our <Link to="/privacy-policy" className="text-brand-300 hover:underline">Privacy Policy</Link> or <Link to="/disclaimer" className="text-brand-300 hover:underline">Disclaimer</Link>.
            </p>
          </div>
        </aside>
      </div>
    </div>
  )
}
