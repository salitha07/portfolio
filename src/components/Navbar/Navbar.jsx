import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import './Navbar.css'

const navigationLinks = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'contact', label: 'Contact' },
]

function NavigationLinks({ activeSection, onNavigate, mobile = false }) {
  return (
    <ul className={mobile ? 'navbar__links navbar__links--mobile' : 'navbar__links'}>
      {navigationLinks.map(({ id, label }) => (
        <li key={id}>
          <a
            className={`navbar__link${activeSection === id ? ' is-active' : ''}`}
            href={`#${id}`}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => onNavigate(id)}
          >
            {label}
            {activeSection === id && (
              <motion.span
                className="navbar__active-indicator"
                layoutId={mobile ? 'mobile-active-indicator' : 'active-indicator'}
                transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                aria-hidden="true"
              />
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

function ResumeLink({ mobile = false }) {
  return (
    <a
      className={mobile ? 'navbar__resume navbar__resume--mobile' : 'navbar__resume'}
      href={`${import.meta.env.BASE_URL}resume.pdf`}
      target="_blank"
      rel="noreferrer"
    >
      Resume
      <ArrowUpRight size={16} strokeWidth={1.8} aria-hidden="true" />
    </a>
  )
}

function Navbar() {
  const [activeSection, setActiveSection] = useState('home')
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  useEffect(() => {
    const sections = navigationLinks
      .map(({ id }) => document.getElementById(id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio)

        if (visibleSections[0]) {
          setActiveSection(visibleSections[0].target.id)
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0, 0.2, 0.5],
      },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    function closeOnEscape(event) {
      if (event.key === 'Escape') {
        setIsMenuOpen(false)
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [])

  function handleNavigate(sectionId) {
    setActiveSection(sectionId)
    setIsMenuOpen(false)
  }

  return (
    <header className="navbar">
      <a className="navbar__brand" href="#home" onClick={() => handleNavigate('home')}>
        SALITHA<span>.</span>
      </a>

      <nav className="navbar__desktop" aria-label="Main navigation">
        <NavigationLinks
          activeSection={activeSection}
          onNavigate={handleNavigate}
        />
      </nav>

      <div className="navbar__actions">
        <ResumeLink />
        <button
          className="navbar__menu-toggle"
          type="button"
          aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={isMenuOpen}
          aria-controls="mobile-navigation"
          onClick={() => setIsMenuOpen((isOpen) => !isOpen)}
        >
          {isMenuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.nav
            className="navbar__mobile-panel"
            id="mobile-navigation"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.18, ease: 'easeOut' }}
          >
            <NavigationLinks
              activeSection={activeSection}
              onNavigate={handleNavigate}
              mobile
            />
            <ResumeLink mobile />
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
