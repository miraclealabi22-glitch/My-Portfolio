import { useEffect, useRef, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowUpRight, Code2, Network, Menu, X } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { projects } from './data/projects'
import { skills } from './data/skills'

gsap.registerPlugin(ScrollTrigger)
const GITHUB = 'https://github.com/miraclealabi22-glitch'
const LINKEDIN = 'https://www.linkedin.com/in/alabi-miracle-031a383a0/'
const TIKTOK = 'https://www.tiktok.com/@misco_uiuxdesing'
const EMAIL = 'miraclealabi22@gmail.com'
const nav = [['Home', '#home'], ['About', '#about'], ['Skills', '#skills'], ['Projects', '#projects'], ['GitHub', '#github'], ['Contact', '#contact']]

function useMotion(root) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = gsap.context(() => {
      gsap.from('.hero-entrance', { y: 24, opacity: 0, duration: .8, stagger: .1, ease: 'power3.out', delay: .15 })
      gsap.from('.hero-portrait', { y: 18, opacity: 0, scale: .98, duration: 1.2, ease: 'power3.inOut', delay: .45 })
      gsap.utils.toArray('[data-reveal]').forEach(el => gsap.from(el, { y: 32, opacity: 0, duration: .8, ease: 'power3.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } }))
      gsap.to('.ticker-track', { xPercent: -50, duration: 28, ease: 'none', repeat: -1 })
      gsap.to('.skill-marquee', { xPercent: -18, ease: 'none', scrollTrigger: { trigger: '#skills', start: 'top bottom', end: 'bottom top', scrub: 1 } })
    }, root)
    return () => ctx.revert()
  }, [root])
}

function Navbar() {
  const [open, setOpen] = useState(false)
  return <><div className="announcement">AVAILABLE FOR SELECT PROJECTS <i /> BASED IN NIGERIA <span>— 2026</span></div><header className="nav-wrap"><a className="brand" href="#home" aria-label="Alabi Miracle home"><span className="brand-mark">m</span><span>ALABI MIRACLE<small>WEB DEVELOPER</small></span></a><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Close navigation' : 'Open navigation'}>{open ? <X/> : <Menu/>}</button><nav className={open ? 'nav-links open' : 'nav-links'}>{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setOpen(false)}>{label}</a>)}<a className="nav-cta" href="#contact" onClick={() => setOpen(false)}>Let’s talk <ArrowUpRight size={14}/></a></nav></header></>
}

function Hero() {
 return <section className="hero section-shell" id="home"><div className="hero-copy"><div className="eyebrow hero-entrance"><span className="eyebrow-dot"/> INDEPENDENT WEB DEVELOPER <span className="eyebrow-line"/> NIGERIA</div><h1 className="hero-title"><span className="hero-entrance">Building digital</span><span className="hero-entrance title-muted">experiences that</span><span className="hero-entrance">solve real <em>problems.</em></span></h1><p className="hero-description hero-entrance">I’m Alabi Miracle, a web developer focused on creating modern web applications and practical digital solutions that help businesses and people work better.</p><div className="hero-actions hero-entrance"><a className="button button-light" href="#projects">Explore my work <ArrowDownRight size={16}/></a><a className="button button-quiet" href={`mailto:${EMAIL}`}>Let’s work together <ArrowUpRight size={16}/></a></div><div className="hero-social hero-entrance"><span>FIND ME ELSEWHERE</span><a href={GITHUB} target="_blank" rel="noreferrer">GITHUB <ArrowUpRight size={12}/></a><b>·</b><a href={LINKEDIN} target="_blank" rel="noreferrer">LINKEDIN <ArrowUpRight size={12}/></a><b>·</b><a href={TIKTOK} target="_blank" rel="noreferrer">TIKTOK <ArrowUpRight size={12}/></a></div></div><div className="hero-visual"><div className="portrait-backdrop"/><div className="hero-portrait"><div className="portrait-placeholder"><span>AM</span><small>PORTRAIT<br/>COMING SOON</small><img src="/images/profile.jpg" alt="Alabi Miracle presenting in front of a display" onLoad={e=>{e.currentTarget.style.display='block';e.currentTarget.parentElement.classList.add('has-photo')}} onError={e=>{e.currentTarget.style.display='none'}}/></div></div><div className="portrait-caption"><span>PORTRAIT / NIGERIA</span><span>ALABI MIRACLE — WEB DEVELOPER</span></div><span className="hero-outline" aria-hidden="true">m</span></div><a className="scroll-cue" href="#about"><span>SCROLL TO EXPLORE</span><ArrowDown size={14}/></a></section>
}

function Ticker() { const labels=['CREATIVE DEVELOPMENT','USER FIRST THINKING','USEFUL DIGITAL TOOLS','DETAIL WITH PURPOSE']; return <div className="ticker" aria-label="Creative development, user first thinking, useful digital tools"><div className="ticker-track">{[0,1,2,3].map((_,i)=><span key={i}>{labels.map((x,j)=><b key={j}>{x}<i/></b>)}</span>)}</div></div> }

function Stats() { return <div className="stats" data-reveal>{[['01','Curious by nature'],['03','Projects listed'],['∞','Always learning'],['NG','Based in Nigeria']].map(([n,l])=><div className="stat" key={l}><strong>{n}</strong><span>{l}</span></div>)}</div> }

function About() { return <section className="about section-shell section-space" id="about"><div className="section-label" data-reveal><span>01 — ABOUT</span><span>A LITTLE CONTEXT</span></div><div className="about-grid"><h2 data-reveal>Thoughtful code.<br/><span>Useful outcomes.</span></h2><div className="about-copy" data-reveal><p className="lead">I’m a web developer in Nigeria who enjoys making the web feel a little more useful, clear and human.</p><p>I’m drawn to the space where good design meets practical engineering: understanding what someone needs, then shaping a digital experience that gets them there without friction.</p><p>My current interests include responsive interfaces, thoughtful interaction, and applications that help small teams do their work with confidence.</p><div className="about-note"><span>MY APPROACH</span><p>Start with the people. Stay curious. Build with care.</p></div></div></div><div className="about-bottom" data-reveal><span>CURIOUS BY DEFAULT</span><ArrowDownRight size={18}/><span>ALWAYS LEARNING</span><ArrowDownRight size={18}/><span>BUILT WITH INTENTION</span></div></section> }

function Skills() { const rows=[skills.slice(0,5), skills.slice(4)]; return <section className="skills section-space" id="skills"><div className="section-shell"><div className="section-label" data-reveal><span>02 — TOOLKIT</span><span>TECHNOLOGIES I WORK WITH</span></div><h2 className="skills-heading" data-reveal>Built on solid <span>foundations.</span></h2><p className="skills-intro" data-reveal>A growing set of tools I use to shape interfaces and bring useful ideas to life.</p></div><div className="skill-art" aria-label="Selected web development technologies"><div className="skill-marquee">{rows.map((row,i)=><div className={`skill-row row-${i}`} key={i}>{[...row,...row].map((s,j)=><span key={`${s}-${j}`}>{s}<i/></span>)}</div>)}</div><div className="skill-stamp"><span>DESIGN<br/>MEETS<br/>FUNCTION</span><div>AM</div><span>EST. ALWAYS<br/>LEARNING</span></div><span className="skill-side-note">THE TOOL IS ONLY AS GOOD AS THE THOUGHT BEHIND IT</span></div></section> }

function ProjectPreview({project}) { return <div className={`project-preview ${project.tone}`}><div className="preview-top"><span>AM / SELECTED WORK</span><span>{project.index} — 03</span></div><div className="preview-window"><div className="window-bar"><i/><i/><i/><span>{project.name.toLowerCase().replaceAll(' ','')}</span></div>{project.image && <img src={project.image} loading="lazy" alt={`${project.name} project preview placeholder`} onError={e=>{e.currentTarget.style.display='none'}}/>}<div className="preview-placeholder"><span>{project.index}</span><b>{project.name}</b><small>PROJECT PREVIEW<br/>TO BE ADDED</small></div></div><div className="preview-foot"><span>PRODUCT / WEB</span><ArrowUpRight size={17}/></div></div> }

function Projects() { return <section className="projects section-shell section-space" id="projects"><div className="section-label" data-reveal><span>03 — SELECTED WORK</span><span>THREE IDEAS IN MOTION</span></div><div className="projects-head" data-reveal><h2>Work in<br/><span>progress.</span></h2><p>A few projects I’m shaping around real world needs. More detail and project imagery will be added as each one is ready to share.</p></div><div className="project-list">{projects.map((p,i)=><article className={`project-row project-row-${i}`} key={p.name} data-reveal><ProjectPreview project={p}/><div className="project-info"><div className="project-meta"><span>{p.index} / 03</span><span className="status"><i/>{p.status}</span></div><p className="project-kind">{p.kind}</p><h3>{p.name}</h3><p className="project-description">{p.description}</p><div className="tech-list">{p.stack.length ? p.stack.map(s=><span key={s}>{s}</span>) : <span>Stack to be confirmed</span>}</div><div className="project-links">{p.demo ? <a href={p.demo} target="_blank" rel="noreferrer">Live project <ArrowUpRight size={14}/></a> : <span>Details coming soon</span>}{p.repo && <a href={p.repo} target="_blank" rel="noreferrer">Repository <ArrowUpRight size={14}/></a>}</div></div></article>)}</div></section> }

function GitHubCalendar({data}) {
  if (!data?.contributions?.length) return <p className="gh-calendar-unavailable">Contribution history is temporarily unavailable. <a href={GITHUB} target="_blank" rel="noreferrer">View it on GitHub ↗</a></p>
  const byDate = new Map(data.contributions.map(day => [day.date, day]))
  const first = new Date(`${data.contributions[0].date}T00:00:00`)
  const last = new Date(`${data.contributions[data.contributions.length - 1].date}T00:00:00`)
  const start = new Date(first); start.setDate(start.getDate() - start.getDay())
  const end = new Date(last); end.setDate(end.getDate() + (6 - end.getDay()))
  const weeks = []
  const monthLabels = []
  let monthSeen = ''
  for (let cursor = new Date(start); cursor <= end; cursor.setDate(cursor.getDate() + 7)) {
    const week = []
    for (let day = 0; day < 7; day++) {
      const date = new Date(cursor); date.setDate(cursor.getDate() + day)
      const key = date.toISOString().slice(0, 10)
      const contribution = byDate.get(key)
      week.push({key, count: contribution?.count || 0, level: contribution?.level || 0})
      const month = date.toLocaleString('en', {month:'short'})
      if (date.getDate() === 1 && month !== monthSeen) { monthLabels.push({index:weeks.length, label:month}); monthSeen = month }
    }
    weeks.push(week)
  }
  const total = data.total?.lastYear ?? Object.values(data.total || {}).reduce((sum, count) => sum + count, 0)
  return <>
    <div className="gh-calendar-heading"><span>Contributions in the last year</span><span className="gh-intensity-title">Contribution intensity</span></div>
    <div className="gh-calendar-layout">
      <div className="gh-calendar-main">
        <div className="gh-months" style={{'--week-count':weeks.length}}>{monthLabels.map(month=><span key={`${month.index}-${month.label}`} style={{gridColumn:month.index+1}}>{month.label}</span>)}</div>
        <div className="gh-grid-scroll"><div className="gh-calendar-grid" role="img" aria-label={`${total} contributions in the last year`} style={{'--week-count':weeks.length}}>{weeks.map((week,i)=><div className="gh-week" key={i}>{week.map(day=><span key={day.key} className={`gh-day level-${day.level}`} title={`${day.count} contribution${day.count===1?'':'s'} on ${day.key}`}/>)}</div>)}</div></div>
        <a className="gh-full-profile" href={GITHUB} target="_blank" rel="noreferrer">View full GitHub profile <ArrowUpRight size={14}/></a>
      </div>
      <aside className="gh-summary">
        <div className="gh-legend"><span>Less</span>{[0,1,2,3,4].map(level=><i key={level} className={`level-${level}`}/>)}<span>More</span></div>
        <div className="gh-total"><span>Contributions</span><b>{total.toLocaleString()}</b><small>in the last year</small></div>
        <div className="gh-stats"><div><span>Repositories</span><b>{profileValue(data.profile?.public_repos)}</b></div><div><span>Followers</span><b>{profileValue(data.profile?.followers)}</b></div><div><span>Following</span><b>{profileValue(data.profile?.following)}</b></div></div>
      </aside>
    </div>
  </>
}
function profileValue(value) { return Number.isFinite(value) ? value.toLocaleString() : '—' }

function GitHub() {
  const [profile,setProfile]=useState(null),[contributions,setContributions]=useState(null),[state,setState]=useState('loading'),[calendarError,setCalendarError]=useState(false)
  useEffect(()=>{let live=true;Promise.allSettled([fetch('https://api.github.com/users/miraclealabi22-glitch').then(r=>{if(!r.ok)throw Error();return r.json()}),fetch('https://github-contributions-api.jogruber.de/v4/miraclealabi22-glitch?y=last').then(r=>{if(!r.ok)throw Error();return r.json()})]).then(([p,c])=>{if(!live)return;if(p.status==='fulfilled')setProfile(p.value);if(c.status==='fulfilled')setContributions(c.value);setState('ready')});return()=>{live=false}},[])
  const total=contributions ? (contributions.total?.lastYear ?? contributions.contributions.reduce((sum,day)=>sum+day.count,0)) : null
  return <section className="github section-space" id="github"><div className="section-shell"><div className="section-label" data-reveal><span>04 — OPEN SOURCE</span><span>OUT IN THE OPEN</span></div><div className="github-dashboard" data-reveal><h2 className="github-dashboard-title">GitHub Activity</h2><div className="github-card">{state==='loading'&&<div className="github-state">Connecting to GitHub<span className="loading-dots">···</span></div>}{state==='ready'&&<><div className="gh-profile"><span className="gh-github-mark" aria-hidden="true"><Code2 size={20}/></span><div><b>{profile?.name||'Alabi Miracle'}</b><span>@{profile?.login||'miraclealabi22-glitch'}{profile?.bio?` · ${profile.bio}`:' · building in public'}</span></div><a href={GITHUB} target="_blank" rel="noreferrer" aria-label="Open GitHub profile"><ArrowUpRight size={16}/></a></div><GitHubCalendar data={{...contributions,profile}}/></>}</div></div></div></section>
}

function Contact() { return <section className="contact section-space" id="contact"><div className="contact-frame section-shell"><div className="section-label" data-reveal><span>05 — CONTACT</span><span>HAVE SOMETHING IN MIND?</span></div><div className="contact-main" data-reveal><div><p className="contact-kicker">GOOD THINGS START WITH A CONVERSATION.</p><h2>Let’s make<br/><span>something useful.</span></h2></div><a className="contact-arrow" href={`mailto:${EMAIL}`} aria-label="Email Alabi Miracle"><ArrowUpRight size={34}/></a></div><div className="contact-bottom" data-reveal><div className="contact-email"><span>EMAIL ME</span><a href={`mailto:${EMAIL}`}>{EMAIL} <ArrowUpRight size={14}/></a></div><div className="contact-links"><span>ELSEWHERE</span><a href={GITHUB} target="_blank" rel="noreferrer"><Code2 size={15}/> GitHub <ArrowUpRight size={12}/></a><a href={LINKEDIN} target="_blank" rel="noreferrer"><Network size={15}/> LinkedIn <ArrowUpRight size={12}/></a><a href={TIKTOK} target="_blank" rel="noreferrer">TikTok · @misco_uiuxdesin <ArrowUpRight size={12}/></a></div></div><div className="contact-watermark">HELLO.</div></div></section> }

function Footer() { return <footer className="footer section-shell"><a className="brand" href="#home"><span className="brand-mark">m</span><span>ALABI MIRACLE<small>WEB DEVELOPER</small></span></a><span>MADE WITH CARE <i/> IN NIGERIA</span><a href="#home">BACK TO TOP ↑</a></footer> }

export default function App(){const root=useRef(null);useMotion(root);return <main ref={root}><Navbar/><Hero/><Ticker/><div className="section-shell"><Stats/></div><About/><Skills/><Projects/><GitHub/><Contact/><Footer/></main>}
