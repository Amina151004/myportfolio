import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../gsapConfig'
import { contact, profile } from '../data/content'

export default function Contact() {
  const scope = useRef(null)
  const panelRef = useRef(null)
  const blobRef = useRef(null)
  const blob2Ref = useRef(null)
  const btnRef = useRef(null)
  const btnTextRef = useRef(null)
  const glowRef = useRef(null)

  useGSAP(
    () => {
      // Entrance animation
      gsap.from('[data-contact-reveal]', {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: 'power3.out',
        stagger: 0.12,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 75%',
        },
      })

      // Continuous floating blob motion
      gsap.to(blobRef.current, {
        x: 24,
        y: 18,
        scale: 1.15,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })

      gsap.to(blob2Ref.current, {
        x: -20,
        y: -14,
        scale: 1.1,
        duration: 7.5,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 0.5,
      })

      // Subtle breathing glow on the CTA
      gsap.to(btnRef.current, {
        boxShadow: '0 0 32px 4px rgba(212, 175, 55, 0.35)',
        duration: 1.8,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
      })
    },
    { scope },
  )

  // Cursor-reactive spotlight glow across the dark panel
  const handlePanelMove = (e) => {
    const rect = panelRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    gsap.to(glowRef.current, {
      x,
      y,
      duration: 0.6,
      ease: 'power3.out',
    })
  }

  // Magnetic pull effect on the email button
  const handleBtnMove = (e) => {
    const rect = btnRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left - rect.width / 2
    const y = e.clientY - rect.top - rect.height / 2
    gsap.to(btnRef.current, {
      x: x * 0.35,
      y: y * 0.35,
      duration: 0.5,
      ease: 'power3.out',
    })
    gsap.to(btnTextRef.current, {
      x: x * 0.15,
      y: y * 0.15,
      duration: 0.5,
      ease: 'power3.out',
    })
  }

  const handleBtnLeave = () => {
    gsap.to(btnRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    })
    gsap.to(btnTextRef.current, {
      x: 0,
      y: 0,
      duration: 0.6,
      ease: 'elastic.out(1, 0.4)',
    })
  }

  return (
    <section id="contact" ref={scope} className="px-6 md:px-10 py-28 max-w-6xl mx-auto">
      <div
        ref={panelRef}
        onMouseMove={handlePanelMove}
        data-cursor-gold
        className="bg-ink text-cream rounded-3xl px-8 sm:px-16 py-16 sm:py-20 text-center relative overflow-hidden"
      >
        {/* cursor-follow spotlight */}
        <div
          ref={glowRef}
          className="pointer-events-none absolute w-72 h-72 rounded-full -translate-x-1/2 -translate-y-1/2 opacity-0 sm:opacity-20 blur-3xl"
          style={{ background: 'radial-gradient(circle, rgba(212,175,55,0.6), transparent 70%)' }}
        />

        {/* floating blobs */}
        <div ref={blobRef} className="absolute -top-16 -right-16 w-48 h-48 blob bg-gold/20" />
        <div ref={blob2Ref} className="absolute -bottom-20 -left-10 w-40 h-40 blob bg-gold/10" />

        <span
          data-contact-reveal
          className="text-sm text-cream/60 tracking-wide inline-block relative"
        >
          05 — Contact
        </span>

        <h2
          data-contact-reveal
          className="font-display text-4xl sm:text-5xl font-semibold tracking-tight mt-4 max-w-xl mx-auto relative"
        >
          {contact.heading}
        </h2>

        <p data-contact-reveal className="text-cream/70 max-w-md mx-auto mt-5 leading-relaxed relative">
          {contact.blurb}
        </p>

        <a
          ref={btnRef}
          data-contact-reveal
          href={`mailto:${contact.email}`}
          onMouseMove={handleBtnMove}
          onMouseLeave={handleBtnLeave}
          className="inline-flex items-center gap-2 rounded-full bg-gold text-ink text-sm font-medium px-7 py-3.5 mt-8 relative hover:bg-cream transition-colors duration-300"
        >
          <span ref={btnTextRef} className="inline-flex items-center gap-2">
            {contact.email}
            <span aria-hidden="true" className="inline-block transition-transform duration-300 group-hover:translate-x-1">
              ↗
            </span>
          </span>
        </a>
      </div>

      <footer className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-10 text-xs text-ink-soft">
        <span>© {new Date().getFullYear()} {profile.name}. All rights reserved.</span>
        <div className="flex gap-6">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer"
              className="relative hover:text-ink transition-colors duration-300 after:absolute after:left-0 after:-bottom-0.5 after:h-px after:w-0 after:bg-ink after:transition-all after:duration-300 hover:after:w-full"
            >
              {s.label}
            </a>
          ))}
        </div>
      </footer>
    </section>
  )
}