import { lazy, Suspense } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import githubLogo from '../../assets/git.png'
import linkedinLogo from '../../assets/linkedin.png'
import './WelcomeSection.css'

const HeroVisual = lazy(() => import('../HeroVisual/HeroVisual.jsx'))

const particles = Array.from({ length: 28 }, (_, index) => ({
  id: index,
  left: `${(index * 37 + 13) % 100}%`,
  top: `${(index * 53 + 7) % 100}%`,
  delay: `${(index % 9) * -0.7}s`,
  duration: `${7 + (index % 6)}s`,
  size: `${index % 5 === 0 ? 3 : 2}px`,
}))

function WelcomeSection() {
  const shouldReduceMotion = useReducedMotion()
  const entrance = shouldReduceMotion
    ? { initial: false, animate: { opacity: 1 } }
    : { initial: { opacity: 0, y: 22 }, animate: { opacity: 1, y: 0 } }

  return (
    <div className="welcome-section">
      <div className="welcome-section__particles" aria-hidden="true">
        {particles.map((particle) => (
          <span
            className="welcome-section__particle"
            key={particle.id}
            style={{
              '--particle-left': particle.left,
              '--particle-top': particle.top,
              '--particle-delay': particle.delay,
              '--particle-duration': particle.duration,
              '--particle-size': particle.size,
            }}
          />
        ))}
      </div>

      <motion.div
        className="welcome-section__copy"
        initial={entrance.initial}
        animate={entrance.animate}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      >
        <p className="welcome-section__eyebrow">
          <span className="welcome-section__status-dot" />
          <span>
            <strong>Salitha Darshana</strong>
            <span className="welcome-section__eyebrow-divider"> / </span>
            Computer Science Undergraduate
          </span>
        </p>

        <h1 className="welcome-section__title" id="welcome-title">
          Building Intelligent
          <br />
          <span>Digital Experiences.</span>
        </h1>

        <p className="welcome-section__description">
          I&apos;m a Computer Science undergraduate focused on full-stack development, creating intuitive user experiences, and building efficient backend systems using modern technologies.
        </p>

        <div className="welcome-section__interests" aria-label="Areas of interest">
          <span>Artificial Intelligence</span>
          <span>UI/UX Design</span>
          <span>Mobile Application Development</span>
          <span>Software Engineering</span>
        </div>

        <div className="welcome-section__actions">
          <a className="welcome-section__primary" href="#projects">
            Explore My Work
            <ArrowRight size={17} aria-hidden="true" />
          </a>
          <a
            className="welcome-section__secondary"
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Salitha_Darshana_Resume.pdf"
          >
            Download CV
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="welcome-section__socials" aria-label="Social profiles">
          <span className="welcome-section__social-label">Find me on</span>
          <a
            href="https://github.com/salitha07"
            target="_blank"
            rel="noreferrer"
            aria-label="Salitha on GitHub (opens in a new tab)"
          >
            <img
              className="welcome-section__social-icon"
              src={githubLogo}
              alt=""
              aria-hidden="true"
            />
            <span>GitHub</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
          <a
            href="https://www.linkedin.com/in/salithadarshana/"
            target="_blank"
            rel="noreferrer"
            aria-label="Salitha on LinkedIn (opens in a new tab)"
          >
            <img
              className="welcome-section__social-icon"
              src={linkedinLogo}
              alt=""
              aria-hidden="true"
            />
            <span>LinkedIn</span>
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </motion.div>

      <motion.div
        className="welcome-section__visual"
        initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92, x: 24 }}
        animate={{ opacity: 1, scale: 1, x: 0 }}
        transition={{ duration: 1, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="welcome-section__visual-glow" aria-hidden="true" />
        <Suspense
          fallback={<div className="hero-visual hero-visual--loading" aria-hidden="true" />}
        >
          <HeroVisual reduceMotion={shouldReduceMotion} />
        </Suspense>
        <div className="welcome-section__visual-caption" aria-hidden="true">
          <span></span>
          <span></span>
        </div>
      </motion.div>

      <a className="welcome-section__scroll" href="#about">
        <span>Scroll to explore</span>
        <ArrowDown size={14} aria-hidden="true" />
      </a>
    </div>
  )
}

export default WelcomeSection
