import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react'
import ContactModal from './ContactModal'

interface ContactModalContextValue {
  open: (subject?: string) => void
  close: () => void
  isOpen: boolean
}

const ContactModalContext = createContext<ContactModalContextValue | null>(null)

export function ContactModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false)
  const [subject, setSubject] = useState<string>('')

  const open = useCallback((subj: string = '') => {
    setSubject(subj)
    setIsOpen(true)
  }, [])

  const close = useCallback(() => setIsOpen(false), [])

  return (
    <ContactModalContext.Provider value={{ open, close, isOpen }}>
      {children}
      <ContactModal
        open={isOpen}
        onClose={close}
        initialSubject={subject}
      />
    </ContactModalContext.Provider>
  )
}

export function useContactModal() {
  const ctx = useContext(ContactModalContext)
  if (!ctx) {
    throw new Error('useContactModal must be used within a ContactModalProvider')
  }
  return ctx
}
