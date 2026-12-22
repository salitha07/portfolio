import { motion, useReducedMotion } from 'framer-motion'
import {
  Blocks,
  BrainCircuit,
  Braces,
  CloudCog,
  Database,
  Fingerprint,
  Layout,
} from 'lucide-react'
import skills from '../../data/skills.js'
import './SkillsSection.css'

const categoryIcons = {
  braces: Braces,
  layout: Layout,
  blocks: Blocks,
  database: Database,
  cloud: CloudCog,
  fingerprint: Fingerprint,
  brain: BrainCircuit,
}

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] },
  },
}

function SkillCard({ skill, index }) {
  const Icon = categoryIcons[skill.icon]
  const reduceMotion = useReducedMotion()

  return (
    <motion.article
      className={`skill-card skill-card--${skill.accent}`}
      variants={cardVariants}
      whileHover={reduceMotion ? undefined : { y: -5 }}
      transition={{ duration: 0.2, ease: 'easeOut' }}
    >
      <div className="skill-card__header">
        <span className="skill-card__icon" aria-hidden="true">
          <Icon size={19} strokeWidth={1.7} />
        </span>
        <h3>{skill.category}</h3>
        <span className="skill-card__index" aria-hidden="true">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <ul className="skill-card__items" aria-label={`${skill.category} skills`}>
        {skill.items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </motion.article>
  )
}

function SkillsSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="skills-section"
      id="skills"
      aria-labelledby="skills-title"
    >
      <div className="skills-section__inner">
        <motion.header
          className="skills-section__header"
          initial={reduceMotion ? false : { opacity: 0, y: 16 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.45 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="skills-section__eyebrow">
            <span>TECHNICAL TOOLKIT</span>
            <span className="skills-section__eyebrow-line" />
            <span>AREAS OF FOCUS</span>
          </p>
          <h2 id="skills-title">
            Skills &amp; <span>Technologies</span>
          </h2>
          <p className="skills-section__intro">
            Languages, frameworks, and platforms across the areas I work with
            and study.
          </p>
        </motion.header>

        <motion.div
          className="skills-section__grid"
          initial={reduceMotion ? false : 'hidden'}
          whileInView={reduceMotion ? undefined : 'visible'}
          viewport={{ once: true, amount: 0.12 }}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.075 } },
          }}
        >
          {skills.map((skill, index) => (
            <SkillCard key={skill.id} skill={skill} index={index} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default SkillsSection
