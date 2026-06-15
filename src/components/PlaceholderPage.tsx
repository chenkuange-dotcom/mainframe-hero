import { Link } from 'react-router-dom'
import { useContactModal } from './ContactModalProvider'

interface PlaceholderPageProps {
  title: string
  tagline: string
  description: string
  ctaLabel?: string
}

export default function PlaceholderPage({
  title,
  tagline,
  description,
  ctaLabel = 'Get in touch',
}: PlaceholderPageProps) {
  const { open: openContact } = useContactModal()

  return (
    <section
      className="relative h-screen flex flex-col justify-center px-5 sm:px-8 md:px-10 overflow-hidden"
      style={{ zIndex: 1 }}
    >
      <div className="max-w-2xl relative z-10">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-black/70 hover:text-black transition-colors mb-6 sm:mb-8 text-sm"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <line x1="19" y1="12" x2="5" y2="12" />
            <polyline points="12 19 5 12 12 5" />
          </svg>
          <span>Back home</span>
        </Link>

        <h1
          className="font-heading tracking-tight text-black mb-4 sm:mb-5"
          style={{
            fontSize: 'clamp(40px, 8vw, 80px)',
            lineHeight: 1.02,
            letterSpacing: '-0.02em',
          }}
        >
          {title}
        </h1>

        <p
          className="text-black mb-3 sm:mb-4"
          style={{
            fontSize: 'clamp(20px, 3.5vw, 28px)',
            lineHeight: 1.25,
            fontWeight: 400,
          }}
        >
          {tagline}
        </p>

        <p
          className="text-black/60 max-w-md mb-8 sm:mb-10"
          style={{
            fontSize: 'clamp(15px, 1.4vw, 17px)',
            lineHeight: 1.6,
          }}
        >
          {description}
        </p>

        <button
          type="button"
          onClick={() => openContact(`Re: ${title}`)}
          className="inline-flex items-center justify-center bg-white text-black border border-black/10 rounded-full text-[14px] sm:text-[15px] px-5 py-2 hover:bg-black hover:text-white transition-colors duration-200"
        >
          {ctaLabel}
        </button>
      </div>
    </section>
  )
}
