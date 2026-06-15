import { useEffect, useState } from 'react'

export interface UseTypewriterResult {
  displayed: string
  done: boolean
}

/**
 * Reveals `text` one character at a time after `startDelay` ms.
 * Each character appears every `speed` ms.
 */
export function useTypewriter(
  text: string,
  speed: number = 38,
  startDelay: number = 600,
): UseTypewriterResult {
  const [displayed, setDisplayed] = useState('')
  const [done, setDone] = useState(false)

  useEffect(() => {
    setDisplayed('')
    setDone(false)

    let intervalId: ReturnType<typeof setInterval> | null = null
    let i = 0

    const startTimeout = setTimeout(() => {
      intervalId = setInterval(() => {
        i += 1
        setDisplayed(text.slice(0, i))
        if (i >= text.length) {
          setDone(true)
          if (intervalId) {
            clearInterval(intervalId)
            intervalId = null
          }
        }
      }, speed)
    }, startDelay)

    return () => {
      clearTimeout(startTimeout)
      if (intervalId) clearInterval(intervalId)
    }
  }, [text, speed, startDelay])

  return { displayed, done }
}
