import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useTypewriter } from '../hooks/useTypewriter'
import { useContactModal } from './ContactModalProvider'

const TYPEWRITER_TEXT =
  'Glad you stopped in. Good taste tends to find us. Now, what are we building?'

type Pill =
  | { kind: 'modal'; label: string; subject: string }
  | { kind: 'link'; label: string; to: string }

const PILLS: Pill[] = [
  { kind: 'modal', label: 'Pitch us an idea', subject: "I'd like to pitch an idea" },
  { kind: 'link', label: 'Come work here', to: '/openings' },
  { kind: 'modal', label: 'Send a brief hello', subject: 'Just saying hi' },
  { kind: 'link', label: 'See how we operate', to: '/studio' },
]

const EMAIL = 'hello@mainframe.co'

export default function Hero() {
  const { displayed, done } = useTypewriter(TYPEWRITER_TEXT, 38, 600)
  const [pillsVisible, setPillsVisible] = useState(false)
  const { open: openContact } = useContactModal()
  const navigate = useNavigate()

  // Pills fade in 400ms after page load, independent of the typewriter.
  useEffect(() => {
    const t = setTimeout(() => setPillsVisible(true), 400)
    return () => clearTimeout(t)
  }, [])

  const handlePillClick = (pill: Pill) => {
    if (pill.kind === 'modal') {
      openContact(pill.subject)
    } else {
      navigate(pill.to)
    }
  }

  return (
    <section
      className="relative h-screen flex flex-col justify-end md:justify-center px-5 sm:px-8 md:px-10 pb-12 md:pb-0 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-xl relative z-10">
        {/* 1. Blurred intro label */}
        <p
          className="pointer-events-none select-none mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.3,
            fontWeight: 400,
            color: '#000',
            filter: 'blur(4px)',
          }}
        >
          Hey there, meet A.R.I.A,
          <br />
          Mainframe&rsquo;s Adaptive Response Interface Agent
        </p>

        {/* 2. Typewriter */}
        <p
          className="mb-5 sm:mb-6"
          style={{
            fontSize: 'clamp(18px, 4vw, 26px)',
            lineHeight: 1.35,
            fontWeight: 400,
            color: '#000',
            minHeight: 54,
          }}
        >
          {displayed}
          {!done && (
            <span
              aria-hidden="true"
              className="inline-block w-[2px] h-[1.1em] bg-black align-middle ml-[2px] cursor-blink"
            />
          )}
        </p>

        {/* 3. Action pills */}
        <div
          className="flex flex-wrap gap-y-1"
          style={{
            opacity: pillsVisible ? 1 : 0,
            transform: pillsVisible ? 'translateY(0)' : 'translateY(8px)',
            transition: 'opacity 0.4s ease, transform 0.4s ease',
          }}
        >
          {PILLS.map((pill) => (
            <button
              key={pill.label}
              type="button"
              onClick={() => handlePillClick(pill)}
              className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-black hover:text-white transition-colors duration-200"
            >
              {pill.label}
            </button>
          ))}

          <button
            type="button"
            onClick={() => openContact()}
            className="inline-flex items-center justify-center gap-2 sm:gap-3 bg-transparent text-white border border-white rounded-full text-[13px] sm:text-[15px] px-4 sm:px-5 py-[0.3em] mx-[0.2em] mb-[0.4em] whitespace-nowrap hover:bg-white hover:text-black transition-colors duration-200"
          >
            <span>
              Reach us:{' '}
              <span className="underline underline-offset-1">{EMAIL}</span>
            </span>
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
        </div>
      </div>
    </section>
  )
}
