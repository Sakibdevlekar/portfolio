/**
 * Contact.tsx — Phase 5
 * Split layout: copy + links (left), form (right).
 * Form is wired for Formspree (drop-in, free tier, no backend needed).
 * Replace FORMSPREE_ENDPOINT with your actual endpoint from formspree.io
 */

import { useState } from 'react'
import { motion } from 'framer-motion'
import { SectionWrapper }  from '../layout/SectionWrapper'
import { FadeIn }          from '../animations/FadeIn'
import { identity }        from '../../data/portfolio.data'
import { SECTION_IDS }     from '../../lib/constants'
import { cn }              from '../../lib/utils'
import {
  Github, Linkedin, Mail, Send,
  CheckCircle2, AlertCircle, Download,
} from 'lucide-react'

const resumeHref = `${import.meta.env.BASE_URL}Sakib_Devlekar_Backend_Engineer.pdf`

// ── Replace with your Formspree endpoint ─────────────────────────
// 1. Create free account at https://formspree.io
// 2. Create a form → copy the endpoint URL here
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/YOUR_FORM_ID'
// ─────────────────────────────────────────────────────────────────

type FormState = 'idle' | 'submitting' | 'success' | 'error'

type FieldError = { name?: string; email?: string; message?: string }

function validate(data: { name: string; email: string; message: string }): FieldError {
  const errors: FieldError = {}
  if (!data.name.trim())       errors.name    = 'Name is required.'
  if (!data.email.trim())      errors.email   = 'Email is required.'
  else if (!/^\S+@\S+\.\S+$/.test(data.email)) errors.email = 'Enter a valid email.'
  if (!data.message.trim())    errors.message = 'Message is required.'
  return errors
}

function InputField({
  id, label, type = 'text', value, onChange, error, multiline = false,
}: {
  id:         string
  label:      string
  type?:      string
  value:      string
  onChange:   (v: string) => void
  error?:     string
  multiline?: boolean
}) {
  const base = cn(
    'w-full px-4 py-3.5 rounded-xl text-sm font-medium',
    'bg-white/50 dark:bg-base-900/50 text-base-800',
    'border border-base-200/60 dark:border-base-200',
    'placeholder:text-base-400 placeholder:font-normal',
    'transition-all duration-200',
    'focus:outline-none focus:ring-2 focus:bg-white dark:focus:bg-base-900',
    error
      ? 'border-red-300 focus:ring-red-200'
      : 'focus:border-signal-500/50 focus:ring-signal-500/20 hover:border-base-300',
  )

  return (
    <div className="relative">
      <label htmlFor={id} className="block text-xs font-semibold tracking-wide text-base-600 mb-2 uppercase">
        {label}
      </label>
      {multiline
        ? (
          <textarea
            id={id}
            rows={5}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Enter your ${label.toLowerCase()}...`}
            className={cn(base, 'resize-none shadow-sm')}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={!!error}
          />
        )
        : (
          <input
            id={id}
            type={type}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder={`Enter your ${label.toLowerCase()}...`}
            className={cn(base, 'shadow-sm')}
            aria-describedby={error ? `${id}-error` : undefined}
            aria-invalid={!!error}
          />
        )
      }
      {error && (
        <p id={`${id}-error`} role="alert" className="absolute -bottom-5 left-0 text-[11px] font-medium text-red-500 flex items-center gap-1">
          <AlertCircle className="w-3 h-3" aria-hidden="true" />
          {error}
        </p>
      )}
    </div>
  )
}

export function Contact() {
  const [form, setForm]     = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FieldError>({})
  const [status, setStatus] = useState<FormState>('idle')

  const set = (field: keyof typeof form) => (v: string) => {
    setForm((f) => ({ ...f, [field]: v }))
    if (errors[field]) setErrors((e) => ({ ...e, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length > 0) { setErrors(errs); return }

    setStatus('submitting')

    const emailRecipient = identity.links.email;
    const triggerMailtoFallback = () => {
      const bodyText = `${form.message}\r\n\r\n---\r\nFrom: ${form.name}\r\nEmail: ${form.email}`;
      const mailtoUrl = `mailto:${emailRecipient}?subject=${encodeURIComponent(`Portfolio Contact: ${form.name}`)}&body=${encodeURIComponent(bodyText)}`;
      window.location.href = mailtoUrl;
      setStatus('success');
      setForm({ name: '', email: '', message: '' })
    }

    const isPlaceholder = FORMSPREE_ENDPOINT.includes('YOUR_FORM_ID') || !FORMSPREE_ENDPOINT.startsWith('https://formspree.io/f/');
    if (isPlaceholder) {
      triggerMailtoFallback()
      return
    }

    try {
      const res = await fetch(FORMSPREE_ENDPOINT, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body:    JSON.stringify(form),
      })
      if (res.ok) {
        setStatus('success')
        setForm({ name: '', email: '', message: '' })
      } else {
        triggerMailtoFallback()
      }
    } catch {
      triggerMailtoFallback()
    }
  }

  return (
    <SectionWrapper
      id={SECTION_IDS.contact}
      label="Contact"
      className="bg-base-100"
    >
      {/* Heading */}
      <FadeIn className="mb-16 text-center max-w-2xl mx-auto">
        <h2 className={cn(
          'font-display font-bold text-base-800',
          'text-[clamp(2rem,4vw,3.5rem)] tracking-tight leading-tight',
        )}>
          Let's build something <span className="text-gradient">extraordinary</span>
        </h2>
        <p className="mt-4 text-base-500 text-lg">
          Open to Forward Deployed Engineering, backend, and integrations roles,
          plus interesting open-source collaboration. I usually respond within 24 hours.
        </p>
      </FadeIn>

      <div className="grid lg:grid-cols-[1fr_1.2fr] gap-12 lg:gap-16 items-center">

        {/* Left: links */}
        <FadeIn direction="left" className="space-y-8">
          
          <div className="relative glass p-8 sm:p-10 rounded-3xl space-y-8 overflow-hidden group border border-base-200/50 hover:border-signal-500/30 transition-colors duration-500">
            
            <div className="relative z-10 space-y-6">
              <div>
                <p className="text-[11px] font-mono uppercase tracking-widest text-signal-500 font-bold mb-2">Connect</p>
                <h3 className="text-2xl font-display font-bold text-base-800">Reach out directly</h3>
              </div>

              <div className="space-y-3">
                <a
                  href={`mailto:${identity.links.email}`}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-white/60 dark:bg-base-900/60 border border-base-200/50 hover:bg-white dark:hover:bg-base-900 hover:border-signal-500/35 hover:shadow-lg transition-all duration-300"
                >
                  <span className="w-10 h-10 rounded-xl bg-base-900 dark:bg-white text-white dark:text-base-900 flex items-center justify-center shadow-lg">
                    <Mail className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-xs text-base-400 font-medium">Email Address</p>
                    <p className="text-sm font-bold text-base-800">{identity.links.email}</p>
                  </div>
                </a>
                
                <div className="grid grid-cols-2 gap-3">
                  <a
                    href={identity.links.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 dark:bg-base-900/60 border border-base-200/50 hover:bg-white dark:hover:bg-base-900 hover:border-signal-500/35 hover:shadow-lg transition-all duration-300"
                  >
                    <span className="w-8 h-8 rounded-lg bg-base-100 border border-base-200 flex items-center justify-center">
                      <Linkedin className="w-4 h-4 text-signal-600" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold text-base-800">LinkedIn</p>
                  </a>
                  <a
                    href={identity.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-4 rounded-2xl bg-white/60 dark:bg-base-900/60 border border-base-200/50 hover:bg-white dark:hover:bg-base-900 hover:border-signal-500/35 hover:shadow-lg transition-all duration-300"
                  >
                    <span className="w-8 h-8 rounded-lg bg-base-100 border border-base-200 flex items-center justify-center">
                      <Github className="w-4 h-4 text-signal-600" aria-hidden="true" />
                    </span>
                    <p className="text-sm font-semibold text-base-800">GitHub</p>
                  </a>
                </div>
              </div>
            </div>
            
            <div className="relative z-10 pt-6 border-t border-base-200/60 flex items-center justify-between">
              <a
                href={resumeHref}
                download
                className="inline-flex items-center gap-2 text-sm font-bold text-signal-600 hover:text-signal-700 transition-colors"
              >
                <Download className="w-4 h-4" aria-hidden="true" />
                Download Resume
              </a>
              
              {identity.available && (
                <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/20">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 shrink-0" style={{ animation: 'glowPulse 2s ease-in-out infinite' }} />
                  <p className="text-[10px] uppercase tracking-wider text-emerald-700 dark:text-emerald-400 font-bold">Available</p>
                </div>
              )}
            </div>
          </div>
        </FadeIn>

        {/* Right: form */}
        <FadeIn direction="right" className="relative">
          <div className="absolute inset-0 bg-gradient-to-tr from-indigo-500/30 via-pink-500/20 to-purple-500/30 blur-3xl rounded-3xl" />
          
          <div className="relative glass p-8 sm:p-10 rounded-3xl shadow-lg border border-white/40 dark:border-base-200/50">
            {status === 'success' ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center gap-4"
              >
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-2">
                  <CheckCircle2 className="w-8 h-8 text-green-500" aria-hidden="true" />
                </div>
                <h3 className="font-display font-bold text-base-800 text-2xl">Message Drafted!</h3>
                <p className="text-base-500 text-sm max-w-sm">
                  Your default email client has been opened to securely send this message. I'll get back to you soon.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  className="mt-6 text-sm font-bold text-signal-500 hover:text-signal-600 transition-colors px-6 py-2 rounded-full bg-signal-500/10"
                >
                  Write another message
                </button>
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                noValidate
                aria-label="Contact form"
                className="space-y-7"
              >
                <div className="grid sm:grid-cols-2 gap-6">
                  <InputField
                    id="contact-name"
                    label="Your name"
                    value={form.name}
                    onChange={set('name')}
                    error={errors.name}
                  />
                  <InputField
                    id="contact-email"
                    label="Email address"
                    type="email"
                    value={form.email}
                    onChange={set('email')}
                    error={errors.email}
                  />
                </div>
                <InputField
                  id="contact-message"
                  label="Message"
                  value={form.message}
                  onChange={set('message')}
                  error={errors.message}
                  multiline
                />

                {status === 'error' && (
                  <p role="alert" className="text-sm text-red-500 flex items-center gap-2">
                    <AlertCircle className="w-4 h-4" aria-hidden="true" />
                    Something went wrong. Try emailing directly.
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className={cn(
                    'w-full flex items-center justify-center gap-2',
                    'px-6 py-4 rounded-xl text-base font-bold',
                    'bg-base-900 text-white dark:bg-white dark:text-base-900',
                    'shadow-xl hover:bg-base-800 dark:hover:bg-base-100 hover:-translate-y-0.5',
                    'active:scale-[0.99] transition-all duration-200',
                    'disabled:opacity-60 disabled:cursor-not-allowed',
                  )}
                >
                  {status === 'submitting' ? (
                    <>
                      <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" aria-hidden="true" />
                      Preparing Message…
                    </>
                  ) : (
                    <>
                      <Send className="w-5 h-5" aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </SectionWrapper>
  )
}
