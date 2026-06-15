import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useContactModal } from './ContactModalProvider'

const NAV_LINKS = [
  { label: 'Labs', to: '/labs' },
  { label: 'Studio', to: '/studio' },
  { label: 'Openings', to: '/openings' },
  { label: 'Shop', to: '/shop' },
] as const

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const { open: openContact } = useContactModal()
  const location = useLocation()

  // Close the mobile overlay whenever the route changes
  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  // Lock body scroll while the mobile overlay is open
  useEffect(() => {
    if (open) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [open])

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-10 px-5 sm:px-8 py-4 sm:py-5 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-3 select-none">
          <span className="font-heading text-[21px] sm:text-[26px] tracking-tight text-black leading-none">
            Mainframe®
          </span>
          <span
            aria-hidden="true"
            className="text-[25px] sm:text-[30px] text-black leading-none select-none"
            style={{ letterSpacing: '-0.02em' }}
          >
            ✳︎
          </span>
        </Link>

        {/* Desktop nav links (center) */}
        <div className="hidden md:flex items-center text-[23px] text-black">
          {NAV_LINKS.map((link, i) => (
            <span key={link.label} className="flex items-center">
              <Link
                to={link.to}
                className="hover:opacity-60 transition-opacity px-1"
              >
                {link.label}
              </Link>
              {i < NAV_LINKS.length - 1 && (
                <span className="select-none" aria-hidden="true">
                  ,
                </span>
              )}
            </span>
          ))}
        </div>

        {/* Desktop CTA (right) */}
        <button
          type="button"
          onClick={() => openContact()}
          className="hidden md:inline-block text-[23px] text-black underline underline-offset-2 hover:opacity-60 transition-opacity bg-transparent border-0 p-0 cursor-pointer"
        >
          Get in touch
        </button>

        {/* Mobile hamburger (below md) */}
        <button
          type="button"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((s) => !s)}
          className="md:hidden flex flex-col items-center justify-center w-8 h-8 gap-[5px]"
        >
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              open ? 'translate-y-[7px] rotate-45' : ''
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              open ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`block w-6 h-[2px] bg-black transition-all duration-300 ${
              open ? '-translate-y-[7px] -rotate-45' : ''
            }`}
          />
        </button>
      </nav>

      {/* Mobile overlay (below md) */}
      <div
        className={`fixed inset-0 md:hidden bg-white/95 backdrop-blur-sm flex flex-col justify-center px-8 gap-8 transition-opacity duration-300 ${
          open
            ? 'opacity-100 pointer-events-auto'
            : 'opacity-0 pointer-events-none'
        }`}
        style={{ zIndex: 9 }}
        aria-hidden={!open}
      >
        {NAV_LINKS.map((link) => (
          <Link
            key={link.label}
            to={link.to}
            className="text-[32px] font-medium text-black hover:opacity-60 transition-opacity"
          >
            {link.label}
          </Link>
        ))}
        <button
          type="button"
          onClick={() => {
            setOpen(false)
            openContact()
          }}
          className="text-[32px] font-medium text-black underline underline-offset-2 bg-transparent border-0 p-0 text-left cursor-pointer"
        >
          Get in touch
        </button>
      </div>
    </>
  )
}
