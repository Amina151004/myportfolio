import { useRef } from 'react'

export default function SpotlightText({ children, radius = 110 }) {
  const ref = useRef(null)

  const handleMove = (e) => {
    const rect = ref.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    ref.current.style.setProperty('--spot-x', `${x}px`)
    ref.current.style.setProperty('--spot-y', `${y}px`)
  }

  const handleLeave = () => {
    ref.current.style.setProperty('--spot-x', '-9999px')
    ref.current.style.setProperty('--spot-y', '-9999px')
  }

  return (
    <span
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className="relative inline-block"
      style={{ '--spot-x': '-9999px', '--spot-y': '-9999px' }}
    >
      <span className="relative z-0">{children}</span>
      <span
        aria-hidden="true"
        className="absolute inset-0 z-10 text-gold pointer-events-none"
        style={{
          WebkitMaskImage: `radial-gradient(circle ${radius}px at var(--spot-x) var(--spot-y), black 0%, black 40%, transparent 80%)`,
          maskImage: `radial-gradient(circle ${radius}px at var(--spot-x) var(--spot-y), black 0%, black 40%, transparent 80%)`,
        }}
      >
        {children}
      </span>
    </span>
  )
}