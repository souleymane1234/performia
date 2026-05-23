import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import './Navbar.css'

const navLinks = [
  { label: 'Accueil', id: 'accueil' },
  { label: 'Solution', id: 'solution' },
  { label: 'Plateforme', id: 'plateforme' },
  { label: 'Tarifs', id: 'tarifs' },
] as const

type SectionId = (typeof navLinks)[number]['id']

export function Navbar() {
  const [activeId, setActiveId] = useState<SectionId>('accueil')

  useEffect(() => {
    const sections = navLinks
      .map((link) => document.getElementById(link.id))
      .filter((el): el is HTMLElement => el !== null)

    if (sections.length === 0) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id as SectionId)
        }
      },
      {
        rootMargin: '-40% 0px -50% 0px',
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  const scrollTo = (id: SectionId) => {
    setActiveId(id)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="navbar">
      <div className="navbar__inner">
        <a
          href="#accueil"
          className="navbar__logo"
          aria-label="PerformIA — Accueil"
          onClick={(e) => {
            e.preventDefault()
            scrollTo('accueil')
          }}
        >
          <span className="navbar__logo-dot" aria-hidden="true" />
          <span className="navbar__logo-text">PerformIA</span>
        </a>

        <nav className="navbar__nav" aria-label="Navigation principale">
          <ul className="navbar__links">
            {navLinks.map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    className={`navbar__link${isActive ? ' navbar__link--active' : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => {
                      e.preventDefault()
                      scrollTo(link.id)
                    }}
                  >
                    {link.label}
                  </a>
                </li>
              )
            })}
          </ul>
        </nav>

        <Link to="/login" className="navbar__cta">
          Commencer
        </Link>
      </div>
    </header>
  )
}
