import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../gsapConfig'

export default function CustomCursor() {
  const scope = useRef(null)

  useGSAP(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const dotX = gsap.quickTo('[data-cursor-dot]', 'x', { duration: 0.15, ease: 'power3' })
    const dotY = gsap.quickTo('[data-cursor-dot]', 'y', { duration: 0.15, ease: 'power3' })
    const ringX = gsap.quickTo('[data-cursor-ring]', 'x', { duration: 0.5, ease: 'power3' })
    const ringY = gsap.quickTo('[data-cursor-ring]', 'y', { duration: 0.5, ease: 'power3' })

    const move = (e) => {
      dotX(e.clientX)
      dotY(e.clientY)
      ringX(e.clientX)
      ringY(e.clientY)
    }

    const grow = () => gsap.to('[data-cursor-ring]', { scale: 1.8, duration: 0.3, ease: 'power2.out' })
    const shrink = () => gsap.to('[data-cursor-ring]', { scale: 1, duration: 0.3, ease: 'power2.out' })

    // Gold theme toggle for dark sections
    const goldOn = () => {
      gsap.to('[data-cursor-dot]', {
        backgroundColor: '#D4AF37',
        duration: 0.35,
        ease: 'power2.out',
      })
      gsap.to('[data-cursor-ring]', {
        borderColor: 'rgba(212, 175, 55, 0.8)',
        boxShadow: '0 0 18px 4px rgba(212, 175, 55, 0.5)',
        duration: 0.35,
        ease: 'power2.out',
      })
    }

    const goldOff = () => {
      gsap.to('[data-cursor-dot]', {
        backgroundColor: 'var(--color-ink, #1a1a1a)',
        duration: 0.35,
        ease: 'power2.out',
      })
      gsap.to('[data-cursor-ring]', {
        borderColor: 'rgba(26, 26, 26, 0.4)',
        boxShadow: '0 0 0px 0px rgba(212, 175, 55, 0)',
        duration: 0.35,
        ease: 'power2.out',
      })
    }

    window.addEventListener('mousemove', move)

    const interactive = document.querySelectorAll('a, button')
    interactive.forEach((el) => {
      el.addEventListener('mouseenter', grow)
      el.addEventListener('mouseleave', shrink)
    })

    const goldZones = document.querySelectorAll('[data-cursor-gold]')
    goldZones.forEach((el) => {
      el.addEventListener('mouseenter', goldOn)
      el.addEventListener('mouseleave', goldOff)
    })

    return () => {
      window.removeEventListener('mousemove', move)
      interactive.forEach((el) => {
        el.removeEventListener('mouseenter', grow)
        el.removeEventListener('mouseleave', shrink)
      })
      goldZones.forEach((el) => {
        el.removeEventListener('mouseenter', goldOn)
        el.removeEventListener('mouseleave', goldOff)
      })
    }
  }, { scope })

  return (
    <div ref={scope}>
      <div
        data-cursor-dot
        aria-hidden="true"
        className="fixed top-0 left-0 z-300 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-ink pointer-events-none"
      />
      <div
        data-cursor-ring
        aria-hidden="true"
        className="fixed top-0 left-0 z-300 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-ink/40 pointer-events-none"
      />
    </div>
  )
}