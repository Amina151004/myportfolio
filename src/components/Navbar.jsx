import { useEffect, useState ,useRef} from 'react'
import { profile } from '../data/content'
import { useGSAP } from '@gsap/react'                  // new
import { gsap } from '../gsapConfig' 
import devIcon from '../assets/dev-icon.png'  

const links = [
  { href: '#hero', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#projects', label: 'Projects' },
  { href: '#education', label: 'Education' },
  { href: '#contact', label: 'Contact' },
]
function AnimatedLogo() {
  const scope = useRef(null)

  useGSAP(
    () => {
      gsap.from('[data-letter]', {
        opacity: 0,
        y: 10,
        duration: 0.5,
        ease: 'power2.out',
        stagger: 0.03,
        delay: 0.3,
      })
    },
    { scope },
  )

  const handleEnter = (e) => {
    gsap.to(e.currentTarget, {
      y: -4,
      scale: 1.15,
      color: '#D9A441',
      duration: 0.2,
      ease: 'power2.out',
    })
  }

  

  const handleLeave = (e) => {
    gsap.to(e.currentTarget, {
      y: 0,
      scale: 1,
      color: '#17181C',
      duration: 0.3,
      ease: 'power2.out',
    })
  }


  

  return (
    <a href="#hero" ref={scope} className="flex items-center gap-2.5">
      <img src={devIcon} alt="logo" className="w-11 h-11 object-contain" />
<span className="font-display text-lg font-semibold tracking-tight flex">
  {profile.name.split(' ')[1].split('').map((char, i) => (
          <span
            key={i}
            data-letter
            onMouseEnter={handleEnter}
            onMouseLeave={handleLeave}
            className="inline-block cursor-default"
            style={{ whiteSpace: char === ' ' ? 'pre' : 'normal' }}
          >
            {char}
          </span>
        ))}
      </span>
    </a>
  )
}

function NavLink({ href, label, isActive }) {
  return (
      <a
      href={href}
      className={`group relative inline-block py-1 transition-colors hover:text-ink ${isActive ? 'text-ink font-medium' : 'text-ink-soft'
      }`}
    >
      {label}
      <span
        className={`absolute left-0 -bottom-0.5 h-px w-full bg-gold origin-left transition-transform duration-300 ease-out ${isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}
      />
    </a>
  )
}

export default function Navbar() {
  const [active, setActive] = useState('#hero')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const sections = links
      .map((l) => document.querySelector(l.href))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )

    sections.forEach((s) => observer.observe(s))
    return () => observer.disconnect()
  }, [])

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-cream/90 backdrop-blur-sm border-b border-line' : ''
      }`}
    >
      <nav className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 py-5">
        <AnimatedLogo />

        <ul className="hidden md:flex items-center gap-8 text-sm">
  {links.map((link) => (
    <li key={link.href}>
      <NavLink href={link.href} label={link.label} isActive={active === link.href} />
    </li>
  ))}
</ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full bg-ink text-cream text-sm px-5 py-2.5 hover:bg-gold hover:text-ink transition-colors"
        >
          Say hello
        </a>
      </nav>
    </header>
  )
}
