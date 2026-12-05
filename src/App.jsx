import { useEffect, useRef, useState } from 'react'
import { Code2, Globe, BarChart3, Database, Wrench, Github, Linkedin, Mail, Phone, MapPin, Download, ArrowUp, Menu, X, Award, GraduationCap, Briefcase, ExternalLink } from 'lucide-react'
import { profile, skills, projects, internship, education, certs } from './data.js'

const ICONS = { Code2, Globe, BarChart3, Database, Wrench }
const NAV = [['about', 'About'], ['skills', 'Skills'], ['projects', 'Projects'], ['experience', 'Internship'], ['education', 'Education'], ['certifications', 'Certifications'], ['contact', 'Contact']]

// Fades a block in once when it scrolls into view
function Reveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setSeen(true); io.disconnect() } }, { threshold: 0.12 })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])
  return <div ref={ref} className={`reveal ${seen ? 'in' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>{children}</div>
}

function Section({ id, title, children }) {
  return (
    <section id={id} className="section">
      <div className="wrap">
        <Reveal><h2>{title}</h2></Reveal>
        {children}
      </div>
    </section>
  )
}

function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="header">
      <div className="wrap bar">
        <a href="#home" className="logo" onClick={() => setOpen(false)}>Soumya K.</a>
        <nav className={`nav ${open ? 'open' : ''}`} aria-label="Main">
          {NAV.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>)}
        </nav>
        <button className="menu" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div className="hero-text">
          <p className="hello">Hi, I am</p>
          <h1>{profile.name}</h1>
          <p className="role">{profile.title}</p>
          <p className="lead">{profile.intro}</p>
          <div className="btns">
            <a className="btn primary" href="#projects">View My Projects</a>
            <a className="btn ghost" href={profile.resume} download><Download size={18} /> Download Resume</a>
          </div>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={22} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={22} /></a>
            <span><MapPin size={16} /> {profile.location}</span>
          </div>
        </div>
        <div className="photo-wrap">
          <div className="photo-frame"><img src={profile.photo} alt="Portrait of Soumya Korukoppula" width="514" height="679" /></div>
        </div>
      </div>
    </section>
  )
}

function About() {
  return (
    <Section id="about" title="About me">
      <div className="about-grid">
        <Reveal><p className="big">{profile.about}</p><p>{profile.objective}</p></Reveal>
        <Reveal delay={120}>
          <div className="card">
            <h3>Technical interests</h3>
            <ul className="plain">{profile.interests.map(i => <li key={i}>{i}</li>)}</ul>
            <h3>Education</h3>
            <p className="muted">B.Tech, Computer Science (Data Science), 2022 to 2026</p>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}

function Skills() {
  return (
    <Section id="skills" title="Technical skills">
      <div className="grid skills">
        {skills.map((s, i) => {
          const Icon = ICONS[s.icon]
          return (
            <Reveal key={s.group} delay={i * 70}>
              <div className="card lift">
                <span className="icon"><Icon size={22} /></span>
                <h3>{s.group}</h3>
                <ul className="tags">{s.items.map(t => <li key={t}>{t}</li>)}</ul>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}

function Projects({ onOpen }) {
  return (
    <Section id="projects" title="Projects">
      <div className="grid two">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 100}>
            <article className="card lift project">
              <p className="muted small">{p.type}</p>
              <h3>{p.title}</h3>
              <p>{p.short}</p>
              <ul className="tags">{p.tech.map(t => <li key={t}>{t}</li>)}</ul>
              <div className="btns">
                <button className="btn primary" onClick={() => onOpen(p)}>View details</button>
                <a className="btn ghost" href={p.repo} target="_blank" rel="noreferrer"><Github size={18} /> GitHub repository</a>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Modal({ project, onClose }) {
  useEffect(() => {
    const k = e => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', k)
    document.body.style.overflow = 'hidden'
    return () => { document.removeEventListener('keydown', k); document.body.style.overflow = '' }
  }, [onClose])
  return (
    <div className="overlay" onClick={onClose}>
      <div className="modal" role="dialog" aria-modal="true" aria-label={project.title} onClick={e => e.stopPropagation()}>
        <button className="close" aria-label="Close details" onClick={onClose}><X size={20} /></button>
        <p className="muted small">{project.type}</p>
        <h3>{project.title}</h3>
        <ul className="list">{project.points.map(t => <li key={t}>{t}</li>)}</ul>
        <ul className="tags">{project.tech.map(t => <li key={t}>{t}</li>)}</ul>
        <a className="btn primary" href={project.repo} target="_blank" rel="noreferrer"><ExternalLink size={18} /> Open repository</a>
      </div>
    </div>
  )
}

function Internship() {
  return (
    <Section id="experience" title="Internship experience">
      <Reveal>
        <div className="card">
          <span className="icon"><Briefcase size={22} /></span>
          <h3>{internship.role}, {internship.org}</h3>
          <p className="muted">{internship.dates}</p>
          <p><strong>Program:</strong> {internship.program}</p>
          <ul className="list">{internship.points.map(t => <li key={t}>{t}</li>)}</ul>
        </div>
      </Reveal>
    </Section>
  )
}

function Education() {
  return (
    <Section id="education" title="Education">
      <ol className="timeline">
        {education.map((e, i) => (
          <Reveal key={e.degree} delay={i * 90}>
            <li>
              <span className="dot"><GraduationCap size={14} /></span>
              <p className="muted small">{e.when}</p>
              <h3>{e.degree}</h3>
              <p>{e.school}</p>
              <p className="score">{e.score}</p>
            </li>
          </Reveal>
        ))}
      </ol>
    </Section>
  )
}

function Certs() {
  return (
    <Section id="certifications" title="Certifications">
      <div className="grid certs">
        {certs.map((c, i) => (
          <Reveal key={c.org} delay={i * 80}>
            <div className="card lift">
              <span className="icon"><Award size={22} /></span>
              <h3>{c.org}</h3>
              <ul className="list">{c.items.map(t => <li key={t}>{t}</li>)}</ul>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}

function Contact() {
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  async function submit(e) {
    e.preventDefault()
    setStatus('sending')
    const data = new FormData(e.target)
    try {
      const res = await fetch('/', { method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' }, body: new URLSearchParams(data).toString() })
      if (!res.ok) throw new Error('failed')
      setStatus('sent'); e.target.reset()
    } catch { setStatus('error') }
  }
  return (
    <Section id="contact" title="Contact">
      <div className="contact-grid">
        <Reveal>
          <ul className="contact-list">
            <li><Mail size={20} /><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><Phone size={20} /><a href={`tel:${profile.phone.replace(/\s/g, '')}`}>{profile.phone}</a></li>
            <li><Linkedin size={20} /><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn profile</a></li>
            <li><Github size={20} /><a href={profile.github} target="_blank" rel="noreferrer">GitHub profile</a></li>
          </ul>
        </Reveal>
        <Reveal delay={100}>
          <form className="card form" name="contact" method="POST" data-netlify="true" netlify-honeypot="bot-field" onSubmit={submit}>
            <input type="hidden" name="form-name" value="contact" />
            <p hidden><label>Do not fill this in: <input name="bot-field" /></label></p>
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
            <label>Message<textarea name="message" rows="5" required /></label>
            <button className="btn primary" disabled={status === 'sending'}>{status === 'sending' ? 'Sending...' : 'Send message'}</button>
            <p role="status" className={`note ${status}`}>
              {status === 'sent' && 'Message sent. Thank you, I will reply soon.'}
              {status === 'error' && `The message could not be sent. Please email me directly at ${profile.email}.`}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  )
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [project, setProject] = useState(null)
  const [showTop, setShowTop] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 900)
    const move = e => {
      document.documentElement.style.setProperty('--mx', e.clientX + 'px')
      document.documentElement.style.setProperty('--my', e.clientY + 'px')
    }
    const scroll = () => setShowTop(window.scrollY > 600)
    window.addEventListener('mousemove', move)
    window.addEventListener('scroll', scroll, { passive: true })
    return () => { clearTimeout(t); window.removeEventListener('mousemove', move); window.removeEventListener('scroll', scroll) }
  }, [])

  return (
    <>
      <div className={`loader ${loading ? '' : 'done'}`} aria-hidden="true"><span /></div>
      <div className="spotlight" aria-hidden="true" />
      <a className="skip" href="#about">Skip to content</a>
      <Header />
      <main>
        <Hero /><About /><Skills /><Projects onOpen={setProject} /><Internship /><Education /><Certs /><Contact />
      </main>
      <footer className="footer">
        <div className="wrap">
          <p>&copy; {new Date().getFullYear()} {profile.name}</p>
          <div className="socials">
            <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={20} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={20} /></a>
            <a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={20} /></a>
          </div>
        </div>
      </footer>
      {project && <Modal project={project} onClose={() => setProject(null)} />}
      <button className={`top ${showTop ? 'show' : ''}`} aria-label="Back to top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={20} /></button>
    </>
  )
}
