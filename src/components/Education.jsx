import { useRef } from 'react'
import { useGSAP } from '@gsap/react'
import { gsap } from '../gsapConfig'
import { education } from '../data/content'

export default function Education() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.from('[data-timeline-item]', {
        opacity: 0,
        x: -20,
        duration: 0.6,
        ease: 'power3.out',
        stagger: 0.15,
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 70%',
        },
      })

      gsap.from('[data-timeline-rail]', {
        scaleY: 0,
        transformOrigin: 'top',
        duration: 1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: scope.current,
          start: 'top 70%',
        },
      })
    },
    { scope },
  )

  return (
    <section id="education" ref={scope} className="px-6 md:px-10 py-28 max-w-6xl mx-auto">
      <div className="mb-14">
        <span className="text-sm text-ink-soft tracking-wide">04 — Path so far</span>
        <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight mt-4">
          Education &amp; experience
        </h2>
      </div>

      <div className="relative max-w-2xl">
        <span
          data-timeline-rail
          className="absolute left-[7px] top-2 bottom-2 w-px bg-line"
        />

        <ol className="space-y-12">
          {education.map((item) => (
            <li data-timeline-item key={item.id} className="relative pl-10">
              <span className="absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full bg-cream border-2 border-gold" />

              <span className="text-xs text-ink-soft tracking-wide">{item.period}</span>
              <h3 className="font-display text-xl font-semibold tracking-tight mt-1">
                {item.title}
              </h3>
              <p className="text-sm text-ink-soft mt-0.5 mb-2">{item.place}</p>
              <p className="text-ink-soft text-sm leading-relaxed max-w-lg">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
