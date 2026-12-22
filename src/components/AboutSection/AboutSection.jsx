import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import profileImage from '../../assets/profile.jpeg'
import universityLogo from '../../assets/uni.png'
import './AboutSection.css'

const interests = [
  'Artificial Intelligence',
  'Cybersecurity',
  'Cloud Infrastructure',
  'Software Applications',
  'Modern Technologies',
]

function AboutSection() {
  const reduceMotion = useReducedMotion()
  const reveal = reduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 20 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true, amount: 0.3 },
        transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
      }

  return (
    <section
      className="about-section"
      id="about"
      aria-labelledby="about-title"
    >
      <div className="about-section__inner">
        <motion.div className="about-section__visual" {...reveal}>
          <div className="about-section__portrait">
            <img
              className="about-section__portrait-image"
              src={profileImage}
              alt="Salitha Darshana"
              loading="lazy"
              decoding="async"
            />
          </div>

          <div className="about-section__education">
            <img
              className="about-section__education-logo"
              src={universityLogo}
              alt="NSBM Green University logo"
              loading="lazy"
              decoding="async"
            />
            <div>
              <span className="about-section__meta">EDUCATION</span>
              <p>Computer Science Undergraduate</p>
              <span className="about-section__institution">
                NSBM Green University
              </span>
            </div>
            <ArrowUpRight
              className="about-section__education-arrow"
              size={16}
              aria-hidden="true"
            />
          </div>
        </motion.div>

        <motion.div className="about-section__content" {...reveal}>
          <p className="about-section__eyebrow">
            <span> ABOUT ME</span>
            <span className="about-section__eyebrow-line" />
            <span>GET TO KNOW ME</span>
          </p>
          <h2 id="about-title">
            Curious mind.
            <br />
            <span>Builder at heart.</span>
          </h2>
          <div className="about-section__biography">
            <p>
            I'm Salitha Darshana, a Computer Science undergraduate at NSBM Green University with a passion for full-stack development, UI/UX design, AI, cybersecurity, and cloud computing.
            </p>
            <p>

I enjoy building complete web applications, from designing intuitive and responsive user interfaces to developing backend services, REST APIs, database integrations, and authentication systems. I have hands-on experience with React, Java, Spring Boot, Python, ASP.NET Core, PostgreSQL, and MySQL.

Through academic and personal projects, I've also explored AI integration, RAG systems, application security, Docker, Microsoft Azure, and Firebase.

I'm passionate about turning ideas into practical digital solutions, solving technical challenges, and continuously expanding my software engineering skills.
            </p>
          </div>

          <div className="about-section__interests">
            <h3>PERSONAL INTERESTS</h3>
            <ul>
              {interests.map((interest) => (
                <li key={interest}>{interest}</li>
              ))}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default AboutSection
