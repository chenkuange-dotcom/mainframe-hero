import { useEffect, useRef, useState } from 'react'

const EMAIL = 'hello@mainframe.co'

interface ContactModalProps {
  open: boolean
  onClose: () => void
  initialSubject?: string
}

async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text)
    return true
  } catch {
    try {
      const el = document.createElement('textarea')
      el.value = text
      el.setAttribute('readonly', '')
      el.style.position = 'fixed'
      el.style.opacity = '0'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
      return true
    } catch {
      return false
    }
  }
}

export default function ContactModal({
  open,
  onClose,
  initialSubject = '',
}: ContactModalProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [subject, setSubject] = useState(initialSubject)
  const [message, setMessage] = useState('')
  const [sent, setSent] = useState(false)
  const [emailCopied, setEmailCopied] = useState(false)
  const cardRef = useRef<HTMLDivElement>(null)

  // Reset whenever the modal opens
  useEffect(() => {
    if (open) {
      setSubject(initialSubject)
      setSent(false)
      setEmailCopied(false)
    }
  }, [open, initialSubject])

  // ESC to close + body scroll lock
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    // Focus first field on open
    requestAnimationFrame(() => {
      const firstInput = cardRef.current?.querySelector<HTMLInputElement>('input')
      firstInput?.focus()
    })
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prev
    }
  }, [open, onClose])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // In a real app this would POST somewhere. For the demo, just show success.
    setSent(true)
  }

  const handleCopyEmail = async () => {
    const ok = await copyToClipboard(EMAIL)
    if (ok) {
      setEmailCopied(true)
      window.setTimeout(() => setEmailCopied(false), 1500)
    }
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Get in touch"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        ref={cardRef}
        className="relative w-full max-w-md bg-white rounded-2xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-black/60 hover:text-black transition-colors"
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>

        {sent ? (
          <div className="py-6 text-center">
            <div className="text-2xl font-heading tracking-tight text-black mb-2">
              Thanks!
            </div>
            <p className="text-black/70 mb-6 text-sm">
              We&rsquo;ll be in touch within 24 hours.
            </p>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center bg-black text-white rounded-full px-5 py-2 text-sm hover:opacity-80 transition-opacity"
            >
              Close
            </button>
          </div>
        ) : (
          <>
            <h2 className="font-heading text-2xl tracking-tight text-black mb-1">
              Get in touch
            </h2>
            <p className="text-sm text-black/60 mb-6">
              Drop a note and we&rsquo;ll get back to you.
            </p>

            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-black/60">Name</span>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="border border-black/15 rounded-md px-3 py-2 text-sm text-black focus:outline-none focus:border-black/50 transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-black/60">Email</span>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border border-black/15 rounded-md px-3 py-2 text-sm text-black focus:outline-none focus:border-black/50 transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-black/60">Subject</span>
                <input
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="border border-black/15 rounded-md px-3 py-2 text-sm text-black focus:outline-none focus:border-black/50 transition-colors"
                />
              </label>
              <label className="flex flex-col gap-1.5">
                <span className="text-xs text-black/60">Message</span>
                <textarea
                  required
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  className="border border-black/15 rounded-md px-3 py-2 text-sm text-black resize-none focus:outline-none focus:border-black/50 transition-colors"
                />
              </label>
              <button
                type="submit"
                className="mt-2 inline-flex items-center justify-center bg-black text-white rounded-full py-2.5 text-sm hover:opacity-80 transition-opacity"
              >
                Send
              </button>
            </form>

            <div className="mt-6 pt-5 border-t border-black/10 flex items-center justify-between gap-3 text-sm">
              <span className="text-black/60">Prefer email?</span>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 text-black hover:opacity-60 transition-opacity"
              >
                <span className="underline underline-offset-2">{EMAIL}</span>
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                </svg>
              </button>
              {emailCopied && (
                <span className="text-[11px] tracking-wide uppercase text-black/60">
                  Copied
                </span>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
