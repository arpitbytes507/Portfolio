import { lazy, Suspense, useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowUp, Award, Braces, Check, Code2,
  Mail, MapPin, Menu, Phone, Sparkles, X,
} from 'lucide-react'
import { links, projects, skills } from './data/portfolio'

const Scene3D = lazy(() => import('./components/Scene3D'))

const navItems = [
  ['Home', 'home'], ['About', 'about'], ['Skills', 'skills'], ['Projects', 'projects'],
  ['Experience', 'experience'], ['Achievements', 'achievements'], ['Contact', 'contact'],
]
const currentYear = new Date().getFullYear()

function revealProps(delay = 0) {
  return {
    initial: { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.12 },
    transition: { duration: 0.5, delay },
  }
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const [showTop, setShowTop] = useState(false)
  const [copied, setCopied] = useState(false)
  const [formStatus, setFormStatus] = useState('')
  const [hasUsable3D] = useState(() => {
    if (typeof window === 'undefined') return false
    if (window.matchMedia('(max-width: 720px), (prefers-reduced-motion: reduce), (pointer: coarse)').matches) return false
    try {
      const canvas = document.createElement('canvas')
      return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'))
    } catch {
      return false
    }
  })

  useEffect(() => {
    let frame = 0
    const onScroll = () => {
      if (frame) return
      frame = window.requestAnimationFrame(() => {
        setShowTop(window.scrollY > 700)
        const sections = navItems.map(([, id]) => document.getElementById(id)).filter(Boolean)
        const current = [...sections].reverse().find((section) => (section?.getBoundingClientRect().top ?? 999) <= 180)
        if (current?.id) setActiveSection(current.id)
        frame = 0
      })
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKeyDown)
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKeyDown)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(links.email)
      setCopied(true)
    } catch {
      setFormStatus(`Email: ${links.email}`)
      return
    }
    window.setTimeout(() => setCopied(false), 1800)
  }

  const submitContact = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    const name = String(data.get('name') || '').trim()
    const email = String(data.get('email') || '').trim()
    const message = String(data.get('message') || '').trim()
    if (!name || !email || !message) {
      setFormStatus('Please complete all fields.')
      return
    }
    const subject = encodeURIComponent(`Portfolio contact from ${name}`)
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`)
    setFormStatus('Opening your email app...')
    window.location.href = `mailto:${links.email}?subject=${subject}&body=${body}`
  }

  return (
    <div className="site-shell">
      <nav className="navbar" aria-label="Primary navigation">
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Go to home">
          <span>AD</span>
        </button>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Toggle navigation">
          {menuOpen ? <X /> : <Menu />}
        </button>
        <div className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map(([label, id]) => (
            <button key={id} className={activeSection === id ? 'active' : ''} onClick={() => scrollTo(id)}>
              {label}
            </button>
          ))}
        </div>
        <a className="nav-resume" href="/resume.pdf" download>Resume</a>
      </nav>

      <main>
        <section id="home" className="hero section">
          <div className="hero-grid" />
          <div className="scene-wrap" aria-hidden="true">
            {hasUsable3D ? (
              <Suspense fallback={<div className="scene-fallback" />}>
                <Scene3D />
              </Suspense>
            ) : (
              <div className="scene-fallback" />
            )}
          </div>
          <div className="hero-content">
            <motion.div {...revealProps(0)}>
              <p className="eyebrow"><span /> AVAILABLE FOR OPPORTUNITIES</p>
              <h1>Hi, I'm <span>Arpit Dhumane.</span></h1>
              <h2>Building Digital Experiences at the <em>Intersection of Code &amp; Intelligence.</em></h2>
              <p className="hero-copy">Computer Science Engineering student, Full-Stack Developer, and AI/ML enthusiast passionate about building intelligent applications and solving real-world problems.</p>
              <div className="hero-actions">
                <button className="button primary" onClick={() => scrollTo('projects')}>Explore My Work <ArrowDown size={18} /></button>
                <a className="button secondary" href="/resume.pdf" download>Download Resume</a>
              </div>
              <div className="social-row">
                <a href={links.github} target="_blank" rel="noreferrer" aria-label="GitHub"><span>GH</span></a>
                <a href={links.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><span>in</span></a>
              </div>
            </motion.div>
          </div>
          <motion.div className="portrait-wrap" {...revealProps(0.15)}>
            <div className="portrait-halo" />
            <img src="/images/arpit-profile.jpg" alt="Arpit Dhumane" className="portrait" fetchPriority="high" />
            <div className="orbit-label label-one"><Code2 /> &lt;/&gt;</div>
            <div className="orbit-label label-two"><Sparkles /> AI</div>
          </motion.div>
        </section>

        <section id="about" className="section">
          <motion.div className="section-heading" {...revealProps()}>
            <p className="eyebrow"><span /> ABOUT ME</p>
            <h2>Beyond the <em>Code</em></h2>
          </motion.div>
          <div className="about-grid">
            <motion.div className="about-visual" {...revealProps()}>
              <div className="visual-frame"><img src="/images/arpit-profile.jpg" alt="Arpit Dhumane portrait" loading="lazy" /></div>
              <div className="code-chip chip-one">Full Stack</div>
              <div className="code-chip chip-two">AI / ML</div>
            </motion.div>
            <motion.div className="about-copy" {...revealProps(0.1)}>
              <p>I'm Arpit Dhumane, a Computer Science Engineering student at Yeshwantrao Chavan College of Engineering, Nagpur, graduating in June 2027.</p>
              <p>I'm passionate about full-stack development, artificial intelligence, machine learning, and building technology that solves practical problems.</p>
              <p>I enjoy taking ideas from concept to implementation, developing interactive web applications, integrating intelligent systems, and continuously exploring emerging technologies.</p>
              <p>My goal is to grow as a software engineer by contributing to meaningful products and collaborating with ambitious engineering teams.</p>
              <div className="highlight-grid">
                {['Full-Stack Development', 'Artificial Intelligence', 'Problem Solving'].map((item, i) => (
                  <div className="highlight-card" key={item}><span>0{i + 1}</span><strong>{item}</strong></div>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        <section id="skills" className="section">
          <motion.div className="section-heading" {...revealProps()}>
            <p className="eyebrow"><span /> CAPABILITIES</p>
            <h2>My Technical <em>Arsenal</em></h2>
          </motion.div>
          <div className="skills-grid">
            {skills.map((group, index) => (
              <motion.article className="skill-card" key={group.category} {...revealProps(index * 0.04)}>
                <div className="skill-card-top"><span>0{index + 1}</span><Braces /></div>
                <h3>{group.category}</h3>
                <div className="tag-list">{group.items.map((item) => <span key={item}>{item}</span>)}</div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="projects" className="section">
          <motion.div className="section-heading" {...revealProps()}>
            <p className="eyebrow"><span /> SELECTED WORK</p>
            <h2>Things I've <em>Built</em></h2>
          </motion.div>
          <div className="projects-grid">
            {projects.map((project, index) => (
              <motion.article className="project-card" key={project.title} {...revealProps(index * 0.07)}>
                <div className={`project-visual visual-${index + 1}`}>
                  <div className="mock-window">
                    <div className="mock-bar"><i /><i /><i /></div>
                    <div className="mock-interface">
                      <div className="mock-sidebar" />
                      <div className="mock-content">
                        <div /><div /><div />
                        <span className="mock-chart" />
                      </div>
                    </div>
                  </div>
                  <span className="project-index">0{index + 1}</span>
                </div>
                <div className="project-body">
                  <p className="project-type">{project.type}</p>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <ul>{project.features.slice(0, 4).map((feature) => <li key={feature}><Check size={14} />{feature}</li>)}</ul>
                  <div className="tag-list">{project.tech.map((tech) => <span key={tech}>{tech}</span>)}</div>
                  <div className="project-links">
                    {project.github && <a href={project.github} target="_blank" rel="noreferrer">GitHub</a>}
                    {project.live && <a href={project.live} target="_blank" rel="noreferrer">Live Demo</a>}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section id="experience" className="section">
          <motion.div className="section-heading" {...revealProps()}>
            <p className="eyebrow"><span /> CAREER</p>
            <h2>Experience &amp; <em>Learning</em></h2>
          </motion.div>
          <motion.div className="timeline" {...revealProps()}>
            <div className="timeline-marker"><Sparkles /></div>
            <div className="timeline-card">
              <div className="timeline-meta"><span>June 2025 – July 2025</span><span>Remote</span></div>
              <h3>AI Intern</h3>
              <p className="organization">Edunet Foundation <span>• AICTE &amp; IBM SkillsBuild</span></p>
              <ul>
                <li>Established a salary prediction model using Linear Regression and Random Forest.</li>
                <li>Achieved an R² score of 0.82+.</li>
                <li>Improved model accuracy by 20% through data cleaning, preprocessing, and categorical encoding.</li>
                <li>Engineered an end-to-end ML pipeline covering preprocessing, feature engineering, training, evaluation, and validation.</li>
              </ul>
            </div>
          </motion.div>
        </section>

        <section id="achievements" className="section">
          <motion.div className="section-heading" {...revealProps()}>
            <p className="eyebrow"><span /> RECOGNITION</p>
            <h2>Milestones &amp; <em>Recognition</em></h2>
          </motion.div>
          <div className="achievement-grid">
            {[
              ['Changethon 2026', 'IIT Roorkee', 'Participated in a national-level social innovation summit focused on solving real-world societal challenges.'],
              ['Convolve 4.0', 'IIT Guwahati', 'Semi-Finalist in a national-level technical competition, demonstrating problem-solving and innovation skills.'],
            ].map(([title, place, text], index) => (
              <motion.article className="achievement-card" key={title} {...revealProps(index * 0.08)}>
                <div className="achievement-icon"><Award /></div>
                <p>0{index + 1} / MILESTONE</p>
                <h3>{title}</h3>
                <strong>{place}</strong>
                <span>{text}</span>
              </motion.article>
            ))}
          </div>
          <motion.div className="education-card" {...revealProps()}>
            <div className="education-icon"><span>YC</span></div>
            <div>
              <p className="project-type">MY ACADEMIC JOURNEY</p>
              <h3>Yeshwantrao Chavan College of Engineering</h3>
              <strong>Bachelor of Technology — Computer Science and Engineering</strong>
              <p><MapPin size={15} /> Nagpur, Maharashtra, India</p>
            </div>
            <div className="education-date"><span>Aug 2023</span><i /><span>Jun 2027</span><b>Currently Pursuing</b></div>
          </motion.div>
        </section>

        <section id="contact" className="section contact-section">
          <motion.div className="contact-heading" {...revealProps()}>
            <p className="eyebrow"><span /> START A CONVERSATION</p>
            <h2>Let's Build Something <em>Together.</em></h2>
            <p>I'm always interested in connecting with developers, founders, recruiters, and people working on interesting technology.</p>
          </motion.div>
          <div className="contact-grid">
            <motion.div className="contact-details" {...revealProps()}>
              <button onClick={copyEmail} className="contact-item"><Mail /><span><small>Email</small>{links.email}</span><b>{copied ? 'Copied' : 'Copy'}</b></button>
              <a href={links.github} target="_blank" rel="noreferrer" className="contact-item"><Code2 /><span><small>GitHub</small>github.com/arpitbytes507</span></a>
              <a href={links.linkedin} target="_blank" rel="noreferrer" className="contact-item"><Braces /><span><small>LinkedIn</small>Arpit Dhumane</span></a>
              <a href="tel:+917499154957" className="contact-item"><Phone /><span><small>Phone</small>{links.phone}</span></a>
              <div className="contact-actions">
                <a className="button primary" href={`mailto:${links.email}`}>Send an Email</a>
                <a className="button secondary" href="/resume.pdf" download>Download Resume</a>
              </div>
            </motion.div>
            <motion.form className="contact-form" onSubmit={submitContact} {...revealProps(0.1)}>
              <label>Name<input name="name" type="text" placeholder="Your name" required /></label>
              <label>Email<input name="email" type="email" placeholder="you@company.com" required /></label>
              <label>Message<textarea name="message" placeholder="Tell me about your idea..." rows={5} required /></label>
              <button className="button primary" type="submit">Send Message <ArrowDown size={16} /></button>
              {formStatus && <p className="form-status" role="status">{formStatus}</p>}
            </motion.form>
          </div>
        </section>
      </main>

      <footer>
        <button className="brand" onClick={() => scrollTo('home')} aria-label="Back to home"><span>AD</span></button>
        <p>Designed &amp; developed by Arpit Dhumane</p>
        <p>© {currentYear} NEXUS</p>
      </footer>

      {showTop && <button className="back-top" onClick={() => scrollTo('home')} aria-label="Back to top"><ArrowUp /></button>}
    </div>
  )
}

export default App
