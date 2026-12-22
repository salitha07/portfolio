import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  CodeXml,
  ExternalLink,
} from 'lucide-react'
import githubLogo from '../../assets/git.png'
import projects from '../../data/projects.js'
import './FeaturedProjects.css'

const projectVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
}

function ProjectImage({ project }) {
  const [hasImageError, setHasImageError] = useState(false)
  const mediaClassName =
    project.imageFit === 'contain'
      ? 'project-card__media project-card__media--contain'
      : 'project-card__media'

  return (
    <div className={mediaClassName}>
      {hasImageError ? (
        <div
          className="project-card__image-fallback"
          role="img"
          aria-label={`Screenshot unavailable for ${project.title}`}
        >
          <CodeXml size={34} strokeWidth={1.2} aria-hidden="true" />
          <span>{project.title}</span>
          <small>PROJECT PREVIEW</small>
        </div>
      ) : (
        <img
          className="project-card__image"
          src={`${import.meta.env.BASE_URL}${project.image}`}
          alt={project.imageAlt}
          loading="lazy"
          decoding="async"
          onError={() => setHasImageError(true)}
        />
      )}
      <div className="project-card__image-overlay" aria-hidden="true" />
      <span className="project-card__number">PROJECT / {project.number}</span>
      <span className="project-card__image-mark" aria-hidden="true">
        <ArrowDownRight size={17} strokeWidth={1.6} />
      </span>
    </div>
  )
}

function ProjectActions({ project }) {
  return (
    <div className="project-card__actions">
      {project.githubUrl ? (
        <a
          className="project-card__action project-card__action--primary"
          href={project.githubUrl}
          target="_blank"
          rel="noreferrer"
        >
          <img
            className="project-card__github-icon"
            src={githubLogo}
            alt=""
            aria-hidden="true"
          />
          GitHub
          <ArrowUpRight size={14} aria-hidden="true" />
        </a>
      ) : (
        <button
          className="project-card__action project-card__action--pending"
          type="button"
          disabled
          title="Repository link not provided"
        >
          <img
            className="project-card__github-icon"
            src={githubLogo}
            alt=""
            aria-hidden="true"
          />
          GitHub link not provided
        </button>
      )}

      {project.liveUrl && (
        <a
          className="project-card__action project-card__action--live"
          href={project.liveUrl}
          target="_blank"
          rel="noreferrer"
        >
          <ExternalLink size={15} aria-hidden="true" />
          View Project
        </a>
      )}
    </div>
  )
}

function ProjectCard({ project }) {
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className="project-card"
      variants={projectVariants}
      initial={reduceMotion ? false : 'hidden'}
      whileInView={reduceMotion ? undefined : 'visible'}
      viewport={{ once: true, amount: 0.2 }}
    >
      <div className="project-card__body">
        <div className="project-card__heading">
          <span className="project-card__index">{project.number}</span>
          <h3>{project.title}</h3>
        </div>

        <div className="project-card__details">
          <p className="project-card__label">Purpose</p>
          <p className="project-card__description">{project.description}</p>
        </div>

        <div className="project-card__details">
          <p className="project-card__label">Key features</p>
          <ul className="project-card__features">
            {project.features.map((feature) => (
              <li key={feature}>
                <Check size={15} aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="project-card__details">
          <p className="project-card__label">Technologies</p>
          <ul className="project-card__technologies" aria-label="Technologies">
            {project.technologies.map((technology) => (
              <li key={technology}>{technology}</li>
            ))}
          </ul>
        </div>

        <ProjectActions project={project} />
      </div>

      <ProjectImage project={project} />
    </motion.article>
  )
}

function FeaturedProjects() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="featured-projects"
      id="projects"
      aria-labelledby="projects-title"
    >
      <div className="featured-projects__inner">
        <motion.div
          className="featured-projects__header"
          initial={reduceMotion ? false : { opacity: 0, y: 18 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <div>
            <p className="featured-projects__eyebrow">
              <span>SELECTED WORK</span>
              <span className="featured-projects__eyebrow-line" />
              <span>
                PROJECTS / {String(projects.length).padStart(2, '0')}
              </span>
            </p>
            <h2 id="projects-title">
              Featured <span>Projects</span>
            </h2>
            <p className="featured-projects__intro">
              A selection of projects, presented with their purpose, features,
              and technologies.
            </p>
          </div>
          <p
            className="featured-projects__count"
            aria-label={`${projects.length} projects`}
          >
            <span>{String(projects.length).padStart(2, '0')}</span> PROJECTS
          </p>
        </motion.div>

        <div className="featured-projects__list">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}

export default FeaturedProjects
