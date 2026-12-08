'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDown, ArrowDownToLine, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2, GraduationCap, Mail, MapPin, Menu, MessageCircle, Phone, Sparkles, Terminal, X } from 'lucide-react'
import { useState } from 'react'
import type { IconType } from 'react-icons'
import { FaJava, FaLinkedinIn } from 'react-icons/fa'
import { SiC, SiCss, SiExpress, SiFlask, SiGit, SiGithub, SiHtml5, SiJavascript, SiMongodb, SiMysql, SiNodedotjs, SiNumpy, SiPandas, SiPython, SiReact, SiScikitlearn, SiTailwindcss } from 'react-icons/si'
import { VscVscode } from 'react-icons/vsc'
import type { PortfolioProfile } from '../v0-cms.config'

const links = [
  ['Home', '#home'], ['About Me', '#about'], ['Experience', '#experience'], ['Skills', '#skills'], ['Projects', '#projects'], ['Certifications', '#certifications'], ['Contact', '#contact'],
]
const skillLogos: Record<string, { icon: IconType; color: string }> = {
  Java: { icon: FaJava, color: '#ED8B00' },
  Python: { icon: SiPython, color: '#3776AB' },
  C: { icon: SiC, color: '#A8B9CC' },
  HTML5: { icon: SiHtml5, color: '#E34F26' },
  CSS3: { icon: SiCss, color: '#1572B6' },
  JavaScript: { icon: SiJavascript, color: '#F7DF1E' },
  React: { icon: SiReact, color: '#61DAFB' },
  'Tailwind CSS': { icon: SiTailwindcss, color: '#06B6D4' },
  Flask: { icon: SiFlask, color: '#E7E9F4' },
  'Node.js': { icon: SiNodedotjs, color: '#5FA04E' },
  'Express.js': { icon: SiExpress, color: '#E7E9F4' },
  NumPy: { icon: SiNumpy, color: '#4D77CF' },
  Pandas: { icon: SiPandas, color: '#E70488' },
  'Scikit-learn': { icon: SiScikitlearn, color: '#F7931E' },
  MongoDB: { icon: SiMongodb, color: '#47A248' },
  MySQL: { icon: SiMysql, color: '#4479A1' },
}
const toolLogos: Record<string, { icon: IconType; color: string }> = {
  'VS Code': { icon: VscVscode, color: '#007ACC' },
  Git: { icon: SiGit, color: '#F05032' },
  GitHub: { icon: SiGithub, color: '#E7E9F4' },
}

function SectionHeading({ eyebrow, title, note }: { eyebrow: string; title: string; note?: string }) {
  return <div className="section-heading"><span className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</span><h2>{title}</h2>{note && <p>{note}</p>}</div>
}

function ProjectVisual({ index, symbol, tint }: { index: string; symbol: string; tint: string }) {
  return <div className={`project-visual visual-${tint}`} aria-hidden="true"><div className="visual-grid" /><div className="visual-window"><div className="window-top"><i /><i /><i /><span>project_{index}.app</span></div><div className="window-content"><div className="visual-mark">{symbol}</div><div className="visual-lines"><b /><b /><b /></div><div className="visual-panel"><i /><i /><i /></div></div></div><span className="visual-index">{index}</span></div>
}

export default function PortfolioHome({ profile }: { profile: PortfolioProfile }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const nameParts = profile.name.trim().split(/\s+/)
  const highlightedName = nameParts.pop() ?? profile.name
  const firstName = nameParts.join(' ')
  const statsIcons = [GraduationCap, BriefcaseBusiness, Code2]
  const contacts = [
    { name: 'Email', detail: profile.email, icon: Mail, href: `mailto:${profile.email}` },
    { name: 'Phone', detail: profile.phone, icon: Phone, href: `tel:${profile.phone.replace(/[^+\d]/g, '')}` },
    { name: 'LinkedIn', detail: profile.linkedinName, icon: FaLinkedinIn, href: profile.linkedinUrl },
    { name: 'GitHub', detail: 'github.com/Konduruharshitha153', icon: SiGithub, href: profile.githubProfileUrl },
  ]
  return (
    <main>
      <header className="site-header">
        <nav className="nav-wrap" aria-label="Main navigation">
          <a className="brand" href="#home" aria-label={`${profile.name} home`}><span className="brand-mark">H<span>.</span></span><span>Harshitha<span className="brand-muted">.dev</span></span></a>
          <div className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
            {links.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
            <a className="nav-resume" href={profile.resumeViewUrl} target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={14} /></a>
          </div>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen}>{menuOpen ? <X /> : <Menu />}</button>
        </nav>
      </header>

      <section id="home" className="hero section-shell">
        <div className="hero-copy">
          <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55 }} className="availability"><span className="live-dot" /> Software development · Machine learning</motion.div>
          <motion.p className="hero-greeting" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .12 }}>HELLO, I AM</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .18, duration: .65 }}>{firstName}<br /><span>{highlightedName}</span><small>{profile.role}</small></motion.h1>
          <motion.p className="hero-intro" initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .3 }}>{profile.intro}</motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .4 }}><a className="button button-primary" href={profile.resumeViewUrl} target="_blank" rel="noreferrer">View Resume <ArrowUpRight size={16} /></a><a className="button button-quiet" href={profile.resumeDownloadUrl} download="Konduru-Harshitha-Resume">Download Resume <ArrowDownToLine size={16} /></a></motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .5 }}><span><MapPin size={14} /> {profile.location}</span><span className="meta-divider" /><span><Terminal size={14} /> Python · Web · Machine learning</span></motion.div>
        </div>
        <motion.div className="hero-art" initial={{ opacity: 0, scale: .94 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: .8, delay: .15 }}>
          <div className="art-orbit orbit-one" /><div className="art-orbit orbit-two" /><div className="hero-glow" />
          <div className="portrait-frame"><Image src="/harshitha-portrait.jpg" alt="Portrait of Harshitha" fill priority sizes="(max-width: 760px) 74vw, 440px" className="portrait" /></div>
          <div className="float-chip chip-code"><Code2 size={17} /><span>Clean code<br /><b>always</b></span></div><div className="float-chip chip-spark"><Sparkles size={17} /><span>Curious mind<br /><b>always learning</b></span></div>
          <div className="art-caption"><span className="caption-line" /> <span>DESIGN · DEVELOP · DELIVER</span></div>
        </motion.div>
        <a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14} /></a>
      </section>

      <section id="about" className="section-shell section-pad">
        <SectionHeading eyebrow="A LITTLE ABOUT ME" title="Building with data, designing with purpose." note={profile.summary} />
        <div className="about-grid">
          <div className="about-copy"><p>{profile.intro}</p><ul className="strength-list">{profile.strengths.map((strength) => <li key={strength}>{strength}</li>)}</ul><a className="text-link" href="#contact">Let&apos;s make something meaningful <ArrowRight size={16} /></a></div>
          <div className="stats-grid">{profile.stats.map((stat, index) => { const Icon = statsIcons[index % statsIcons.length]; return <div className="stat-card" key={stat.label}><div className="stat-icon"><Icon size={17} /></div><strong>{stat.value}</strong><span>{stat.label}</span></div> })}</div>
        </div>
        <div className="education-block"><div className="education-title"><span className="eyebrow"><span className="eyebrow-dot" /> THE JOURNEY SO FAR</span><h3>Education</h3></div><div className="timeline">{profile.education.map((item) => <div className="timeline-item" key={item.degree}><div className="timeline-point" /><div className="education-card"><div><span className="education-tag">{item.result}</span><h4>{item.degree}</h4><p>{item.institution} · {item.location}</p></div><span className="education-year">{item.period}</span></div></div>)}</div></div>
      </section>

      <section id="experience" className="section-shell section-pad experience-section">
        <SectionHeading eyebrow="PROFESSIONAL EXPERIENCE" title="Learning by doing." note="Internships focused on machine learning and the quality of data behind it." />
        <div className="experience-list">{profile.experience.map((item, index) => <motion.article className="experience-card" key={`${item.company}-${item.role}`} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .4, delay: index * .08 }}><div className="experience-top"><div><span className="education-tag">{item.period}</span><h3>{item.role}</h3><p>{item.company}</p></div><span className="experience-icon"><BriefcaseBusiness size={18} /></span></div><p className="experience-summary">{item.summary}</p><ul>{item.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul></motion.article>)}</div>
      </section>

      <section id="skills" className="skills-section section-pad"><div className="section-shell"><SectionHeading eyebrow="WHAT I WORK WITH" title="Tools of the trade." note="A resume-backed toolkit across software development, web applications, and machine learning." /><div className="skills-layout"><div className="skill-panel"><div className="panel-label"><span className="panel-icon"><Code2 size={17} /></span><div><h3>Technical skills</h3><p>Languages, web, data & machine learning</p></div><span className="panel-count">{profile.skills.length.toString().padStart(2, '0')}</span></div><div className="skill-list">{profile.skills.map((name, i) => { const { icon: Icon, color } = skillLogos[name] ?? { icon: Code2, color: '#E7E9F4' }; return <motion.div key={name} className="skill-chip" initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .025 }} whileHover={{ scale: 1.045, boxShadow: `0 0 24px ${color}30` }}><Icon className="skill-logo" style={{ color }} aria-hidden="true" /><span>{name}</span></motion.div> })}</div></div><div className="skill-panel tools-panel"><div className="panel-label"><span className="panel-icon panel-icon-blue"><Terminal size={17} /></span><div><h3>Tools I use</h3><p>My everyday toolkit</p></div><span className="panel-count">{profile.tools.length.toString().padStart(2, '0')}</span></div><div className="tool-list">{profile.tools.map((name, i) => { const { icon: Icon, color } = toolLogos[name] ?? { icon: Terminal, color: '#8BC1FF' }; return <motion.div className="tool-chip" key={name} initial={{ opacity: 0, y: 8 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * .04 }} whileHover={{ scale: 1.045, boxShadow: `0 0 24px ${color}30` }}><Icon className="tool-logo" style={{ color }} aria-hidden="true" /><span>{name}</span></motion.div> })}</div></div></div></div></section>

      <section id="projects" className="section-shell section-pad"><SectionHeading eyebrow="SELECTED WORK" title={"Projects from the resume."} note="Applied software development and machine learning, from data preparation through deployed interfaces." /><div className="projects-grid">{profile.projects.map((project, i) => <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ duration: .45, delay: i * .08 }}>{project.image ? <div className="project-visual project-visual-image"><Image src={project.image} alt={project.imageAlt ?? `${project.title} project preview`} fill sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 420px" className="project-preview-image" /></div> : <ProjectVisual index={(i + 1).toString().padStart(2, '0')} symbol={i === 0 ? '⌁' : '✳'} tint={project.tint} />}<div className="project-body"><div className="project-kicker"><span>{project.category}</span><span>/{(i + 1).toString().padStart(2, '0')}</span></div><h3>{project.title}</h3><p className="project-description">{project.summary}</p><ul className="project-highlights">{project.highlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul><div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div><div className="project-links">{project.githubUrl && <a href={project.githubUrl} target="_blank" rel="noreferrer" aria-label={`View ${project.title} on GitHub`}><SiGithub size={14} /> GitHub</a>}{project.liveDemoUrl && <a href={project.liveDemoUrl} target="_blank" rel="noreferrer"><span>Live demo</span><ArrowUpRight size={13} /></a>}<a href={`mailto:${profile.email}?subject=${encodeURIComponent(`Question about ${project.title}`)}`}>Ask about it <ArrowUpRight size={13} /></a></div></div></motion.article>)}</div></section>

      <section id="certifications" className="section-shell section-pad certifications-section"><SectionHeading eyebrow="CERTIFICATIONS" title="Learning beyond the classroom." note="Courses and programs listed on my resume." /><div className="certifications-grid">{profile.certifications.map((certification) => <div className="certification-card" key={certification}><span className="certification-mark"><GraduationCap size={18} /></span><span>{certification}</span></div>)}</div></section>

      <section id="contact" className="contact-section section-pad"><div className="section-shell"><SectionHeading eyebrow="SAY HELLO" title="Get in touch." note="For collaboration, opportunities, or questions about my work, use the contact details below." /><div className="contact-grid"><div className="contact-cards">{contacts.map(({ name, detail, icon: Icon, href }) => { const content = <><span className="contact-icon"><Icon size={17} /></span><span className="contact-info"><b>{name}</b><small>{detail}</small></span>{href && <ArrowUpRight size={15} className="contact-arrow" />}</>; return href ? <a className="contact-card" href={href} key={name} target={name === 'LinkedIn' || name === 'GitHub' ? '_blank' : undefined} rel={name === 'LinkedIn' || name === 'GitHub' ? 'noreferrer' : undefined}>{content}</a> : <div className="contact-card" key={name}>{content}</div> })}</div><div className="contact-form"><div className="form-top"><span className="form-icon"><MessageCircle size={18} /></span><div><h3>Reach out directly</h3><p>Choose whichever contact method works for you.</p></div></div><p className="contact-prompt">I&apos;m happy to discuss software development, machine-learning projects, and opportunities to collaborate.</p><a className="button button-primary submit-button" href={`mailto:${profile.email}`}>Email {highlightedName} <ArrowUpRight size={16} /></a><span className="form-hint">{profile.email} · {profile.phone}</span></div></div></div></section>

      <footer className="footer section-shell"><a className="brand footer-brand" href="#home"><span className="brand-mark">H<span>.</span></span><span>{profile.name}<span className="brand-muted">.dev</span></span></a><span className="footer-copy">© {new Date().getFullYear()} {profile.name}. All rights reserved.</span><div className="footer-socials"><a href={`mailto:${profile.email}`} aria-label={`Email ${profile.name}`}><Mail size={16} /></a><a href={`tel:${profile.phone.replace(/[^+\d]/g, '')}`} aria-label={`Call ${profile.name}`}><Phone size={16} /></a><a href={profile.linkedinUrl} target="_blank" rel="noreferrer" aria-label={`${profile.name} on LinkedIn`}><FaLinkedinIn size={16} /></a><a href={profile.githubProfileUrl} target="_blank" rel="noreferrer" aria-label={`${profile.name} on GitHub`}><SiGithub size={16} /></a></div></footer>
    </main>
  )
}
