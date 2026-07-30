import { useRef, useState } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../gsapConfig'

export default function LoadingScreen({ onComplete }) {
  const scope = useRef(null)
  const textRef = useRef(null)
  const [text] = useState('Welcome')

  useGSAP(
    () => {
      const chars = gsap.utils.toArray('[data-char]')

      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.()
        },
      })

      // Characters rise in one by one
      tl.from(chars, {
        opacity: 0,
        y: 40,
        rotateX: -90,
        duration: 0.7,
        ease: 'back.out(2)',
        stagger: 0.05,
      })

        // Small pause so it can be read
        .to({}, { duration: 0.5 })

        // Text exits upward
        .to(chars, {
          opacity: 0,
          y: -40,
          duration: 0.5,
          ease: 'power3.in',
          stagger: 0.03,
        })

        // Underline/progress bar shrinks away
        .to(
          '[data-loader-bar]',
          {
            scaleX: 0,
            transformOrigin: 'right',
            duration: 0.5,
            ease: 'power3.inOut',
          },
          '<'
        )

        // Panels wipe up to reveal the page
        .to(
          '[data-loader-panel]',
          {
            yPercent: -100,
            duration: 0.9,
            ease: 'power4.inOut',
            stagger: 0.08,
          },
          '-=0.1'
        )
    },
    { scope }
  )

  return (
  <div ref={scope} className="fixed inset-0 z-500">
    {/* second panel now BEHIND, for the layered wipe effect */}
    <div data-loader-panel className="absolute inset-0 bg-cream z-10" />

    {/* Wiping panel with text — stays on top */}
    <div data-loader-panel className="absolute inset-0 bg-ink z-20 flex items-center justify-center">
      <div ref={textRef} className="flex overflow-hidden">
        {text.split('').map((char, i) => (
          <span
            key={i}
            data-char
            className="font-display text-4xl sm:text-6xl font-semibold text-cream inline-block"
            style={{ transformOrigin: 'bottom center' }}
          >
            {char === ' ' ? '\u00A0' : char}
          </span>
        ))}
      </div>

      {/* progress bar under the text */}
      <div className="absolute bottom-16 left-1/2 -translate-x-1/2 w-40 h-px bg-gold/40 overflow-hidden">
        <div data-loader-bar className="h-full w-full bg-gold origin-left" />
      </div>
    </div>
  </div>
)
}