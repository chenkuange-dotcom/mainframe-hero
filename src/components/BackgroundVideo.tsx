import { useEffect, useRef } from 'react'

const VIDEO_URL =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260530_042513_df96a13b-6155-4f6e-8b93-c9dee66fba08.mp4'

const SENSITIVITY = 0.8
const SEEK_EPSILON = 0.01

export default function BackgroundVideo() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const prevXRef = useRef<number | null>(null)
  const targetTimeRef = useRef<number>(0)
  const seekingRef = useRef<boolean>(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onMouseMove = (e: MouseEvent) => {
      // Need at least metadata to know the duration
      if (video.readyState < 2) return

      const prev = prevXRef.current
      if (prev === null) {
        prevXRef.current = e.clientX
        return
      }
      const delta = e.clientX - prev
      prevXRef.current = e.clientX

      const duration = video.duration
      if (!isFinite(duration) || duration <= 0) return

      const raw =
        video.currentTime + (delta / window.innerWidth) * SENSITIVITY * duration
      const next = Math.max(0, Math.min(duration, raw))

      // Always update the latest desired target
      targetTimeRef.current = next

      // Only kick off a new seek if we're not already seeking.
      // If we are, the onSeeked handler will re-aim at the latest target.
      if (!seekingRef.current) {
        seekingRef.current = true
        video.currentTime = next
      }
    }

    const onSeeked = () => {
      // If the target moved during the seek, chase it; otherwise open the gate.
      if (Math.abs(targetTimeRef.current - video.currentTime) > SEEK_EPSILON) {
        video.currentTime = targetTimeRef.current
      } else {
        seekingRef.current = false
      }
    }

    const onMouseLeaveWindow = () => {
      prevXRef.current = null
    }

    window.addEventListener('mousemove', onMouseMove)
    video.addEventListener('seeked', onSeeked)
    window.addEventListener('mouseleave', onMouseLeaveWindow)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      video.removeEventListener('seeked', onSeeked)
      window.removeEventListener('mouseleave', onMouseLeaveWindow)
    }
  }, [])

  return (
    <video
      ref={videoRef}
      src={VIDEO_URL}
      muted
      playsInline
      preload="auto"
      className="fixed inset-0 z-0 w-full h-full object-cover"
      style={{ objectPosition: '70% center' }}
    />
  )
}
