import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  ArrowUpRight,
  AtSign,
} from 'lucide-react'
import githubLogo from '../../assets/git.png'
import linkedinLogo from '../../assets/linkedin.png'
import './ContactSection.css'

const contactEmail = 'salithad889@gmail.com'

const socialLinks = [
  {
    label: 'GitHub',
    href: 'https://github.com/salitha07',
    logo: githubLogo,
  },
  {
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/salithadarshana/',
    logo: linkedinLogo,
  },
]

function ContactForm() {
  const [statusMessage, setStatusMessage] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get('name') || '').trim()
    const senderEmail = String(formData.get('email') || '').trim()
    const message = String(formData.get('message') || '').trim()
    const subject = `Portfolio message from ${name}`
    const body = `Name: ${name}\nEmail: ${senderEmail}\n\n${message}`
    const mailtoUrl = `mailto:${contactEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`

    window.location.href = mailtoUrl
    setStatusMessage(
      `Your email app should open with this message. It is not sent until you send it there. If it does not open, email ${contactEmail}.`,
    )
  }

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="contact-form__row">
        <label className="contact-form__field">
          <span>Your name</span>
          <input
            type="text"
            name="name"
            autoComplete="name"
            placeholder="Jane Smith"
            required
          />
        </label>
        <label className="contact-form__field">
          <span>Your email</span>
          <input
            type="email"
            name="email"
            autoComplete="email"
            placeholder="jane@example.com"
            required
          />
        </label>
      </div>

      <label className="contact-form__field">
        <span>Message</span>
        <textarea
          name="message"
          rows="5"
          placeholder="Tell me a little about what you have in mind..."
          required
        />
      </label>

      <div className="contact-form__submit-row">
        <button className="contact-form__submit" type="submit">
          Open Email App
          <ArrowUpRight size={16} aria-hidden="true" />
        </button>
        <p className="contact-form__privacy-note">
          Your email app opens to send the message.
        </p>
      </div>

      <p className="contact-form__status" role="status" aria-live="polite">
        {statusMessage}
      </p>
    </form>
  )
}

function ContactSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section
      className="contact-section"
      id="contact"
      aria-labelledby="contact-title"
    >
      <div className="contact-section__inner">
        <motion.div
          className="contact-section__intro"
          initial={reduceMotion ? false : { opacity: 0, y: 20 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
        >
          <p className="contact-section__eyebrow">
            <span>CONTACT</span>
            <span className="contact-section__eyebrow-line" />
            <span>GET IN TOUCH</span>
          </p>
          <h2 id="contact-title">
            Let&apos;s start a
            <br />
            <span>conversation.</span>
          </h2>
          <p className="contact-section__description">
            Have a question, idea, or opportunity to discuss? Send me a message
            and I&apos;ll be glad to hear from you.
          </p>

          <a
            className="contact-section__email"
            href={`mailto:${contactEmail}`}
          >
            <span className="contact-section__email-icon" aria-hidden="true">
              <AtSign size={17} />
            </span>
            <span>
              <small>EMAIL ME DIRECTLY</small>
              <strong>{contactEmail}</strong>
            </span>
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>

          <div className="contact-section__socials">
            <span>CONNECT</span>
            {socialLinks.map(({ label, href, logo }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noreferrer"
                aria-label={`${label} profile (opens in a new tab)`}
              >
                <img
                  className="contact-section__social-icon"
                  src={logo}
                  alt=""
                  aria-hidden="true"
                />
                {label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="contact-section__form-wrap"
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{
            duration: 0.58,
            delay: reduceMotion ? 0 : 0.12,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <div className="contact-section__form-heading">
            <span>DROP A MESSAGE</span>
            <span className="contact-section__online">
              <i aria-hidden="true" />
              EMAIL FORM
            </span>
          </div>
          <ContactForm />
        </motion.div>
      </div>
    </section>
  )
}

export default ContactSection
