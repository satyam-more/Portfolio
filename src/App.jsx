import { ArrowDown, ArrowUpRight, ArrowRight, Github, Linkedin, Mail, Terminal, Activity, ShoppingBag, Wallet, Smartphone, Database, Workflow, Code2, Layers3, CheckCircle2, LockKeyhole, Cpu, Server } from 'lucide-react'
import { useEffect, useState } from 'react'

const email = 'satyammore06@gmail.com'

function gmailCompose(subject = 'Project inquiry') {
  const params = new URLSearchParams({ view: 'cm', fs: '1', to: email, su: subject })
  return 'https://mail.google.com/mail/?' + params.toString()
}
const github = 'https://github.com/satyam-more'
const linkedin = 'https://www.linkedin.com/in/satyam-more-2a084b332/'
const projects = [
  { title: 'SysPilot', category: 'AI / SYSTEM ENGINEERING', theme: 'pilot', icon: Terminal, number: '01', question: 'What if diagnosing your computer felt as easy as asking a question?', description: 'I built a system health assistant that translates everyday questions into diagnostics, explains the results, and asks before making changes to the system.', stack: ['Python', 'MCP', 'React', 'TypeScript'], features: ['39 diagnostic tools', 'Approval-gated actions', 'Natural-language interface'], slug: 'SysPilot' },
  { title: 'Stream Monitor', category: 'REAL-TIME DATA / IOT', theme: 'stream', icon: Activity, number: '02', question: 'What if you could see a machine’s health as it happens?', description: 'A real-time telemetry pipeline connects a simulator to a dashboard, stores measurements, and raises alerts when configured thresholds are crossed.', stack: ['FastAPI', 'WebSocket', 'MongoDB', 'React'], features: ['Live telemetry', 'Threshold alerts', 'REST API'], slug: 'stream-monitor', demo: 'https://stream-monitor-web.netlify.app/' },
  { title: 'Fashion Hub', category: 'COMMERCE / FULL STACK', theme: 'fashion', icon: ShoppingBag, number: '03', question: 'How can a retail business bring its entire workflow online?', description: 'A full-stack fashion storefront with product discovery, shopping carts, order management and a dedicated admin panel.', stack: ['React', 'Node.js', 'Express', 'MySQL'], features: ['Storefront', 'Order workflow', 'Admin dashboard'], slug: 'Fashion-Hub' },
  { title: 'Smart Finance Manager', category: 'MACHINE LEARNING / FINTECH', theme: 'finance', icon: Wallet, number: '04', question: 'Can software make a financial goal easier to understand?', description: 'A personal finance application that calculates financial metrics and uses a machine-learning model to estimate savings-goal feasibility.', stack: ['Python', 'Flask', 'scikit-learn', 'MySQL'], features: ['Goal planning', 'ML prediction', 'Financial metrics'], slug: 'Smart-Finance-Manager' },
  { title: 'Agent CRM', category: 'MOBILE / BUSINESS TOOLS', theme: 'crm', icon: Smartphone, number: '05', question: 'Can a business replace scattered records with one clear workflow?', description: 'An Android CRM concept for organizing insurance clients, policies and renewal reminders.', stack: ['Java', 'Android', 'Firebase'], features: ['Client records', 'Policy tracking', 'Reminders'] },
]
const services = [
  { number: '01', icon: Server, title: 'Build your backend.', description: 'APIs, authentication, database design, integrations and the business logic that powers a product.' },
  { number: '02', icon: Layers3, title: 'Bring your idea online.', description: 'Responsive web applications, dashboards, storefronts and internal tools with a clear user experience.' },
  { number: '03', icon: Workflow, title: 'Make work smarter.', description: 'Practical AI integrations, automated workflows and tools that reduce repetitive manual work.' },
]
const toolkit = [
  ['Backend', ['Python', 'FastAPI', 'Flask', 'Node.js', 'Express']],
  ['Frontend', ['React', 'TypeScript', 'JavaScript', 'HTML / CSS']],
  ['Data & infrastructure', ['MySQL', 'MongoDB', 'Docker', 'Git', 'Linux']],
  ['Intelligent systems', ['MCP', 'scikit-learn', 'LLM integration']],
]
const nav = [['#journey', 'Story'], ['#work', 'Work'], ['#services', 'Services'], ['#contact', 'Contact']]

function External({ href, children, className = '' }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className={className}>{children}</a>
}
function Chapter({ number, label, title, description }) {
  return <div className="chapter-heading"><div className="chapter-marker"><span>{number}</span><span className="marker-line" /><span>{label}</span></div><h2>{title}</h2>{description && <p>{description}</p>}</div>
}
function useStoryMotion() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const targets = Array.from(document.querySelectorAll(
      '.chapter-heading, .journey-quote, .timeline article, .project-visual, .project-copy, .service-card, .process-grid > div, .toolkit-grid > article, .work-footer, .learning-note, .contact-inner'
    ))
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue
        entry.target.dataset.motion = 'visible'
        observer.unobserve(entry.target)
      }
    }, { threshold: 0.06, rootMargin: '0px 0px -4% 0px' })
    targets.forEach(target => {
      const rect = target.getBoundingClientRect()
      if (rect.top >= window.innerHeight) {
        target.dataset.motion = 'pending'
        observer.observe(target)
      } else {
        target.dataset.motion = 'visible'
      }
    })
    return () => {
      observer.disconnect()
      targets.forEach(target => delete target.dataset.motion)
    }
  }, [])
}

function ReadingProgress() {
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    function update() {
      const range = document.documentElement.scrollHeight - window.innerHeight
      setProgress(range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => { window.removeEventListener('scroll', update); window.removeEventListener('resize', update) }
  }, [])
  return <div className="reading-progress" aria-hidden="true" style={{ transform: 'scaleX(' + progress + ')' }} />
}
function HeroArt() {
  return <div className="hero-art" aria-hidden="true">
    <div className="art-top"><span><span className="signal" /> SYSTEMS THINKING</span><span>SM / 01</span></div>
    <div className="orb-field"><div className="orb-ring ring-outer" /><div className="orb-ring ring-middle" /><div className="orb-ring ring-inner" /><div className="orb-core"><Code2 size={44} strokeWidth={1.3} /></div><span className="orbit-label orbit-api"><Server size={14} /> API</span><span className="orbit-label orbit-data"><Database size={14} /> DATA</span><span className="orbit-label orbit-ai"><Cpu size={14} /> AI</span><span className="orbit-label orbit-ui"><Layers3 size={14} /> UI</span></div>
    <div className="art-bottom"><span>IDEA</span><span className="art-track"><i /></span><span>IMPACT</span></div>
    <p>Everything connects.</p>
  </div>
}
function ProjectVisual({ project }) {
  const Icon = project.icon
  return <div className={'project-visual ' + project.theme} aria-label={project.title + ' illustrative concept, not a live screenshot'}>
    <div className="visual-header"><span><Icon size={17} /> {project.title}</span><span className="visual-index">FIG. {project.number}</span></div>
    <div className="visual-content">
      {project.theme === 'pilot' && <div className="mock-terminal"><div className="mock-window"><i /><i /><i /><span>diagnostics / session</span></div><div className="mock-terminal-body"><p className="terminal-prompt">&gt; Why is my computer slow?</p><p className="terminal-response"><span>✓</span> Inspect CPU and memory</p><p className="terminal-response"><span>✓</span> Review background processes</p><div className="mock-approval"><LockKeyhole size={14} /> Changes require approval</div></div></div>}
      {project.theme === 'stream' && <div className="mock-dashboard"><div className="mock-metrics"><div><span>TEMPERATURE</span><strong>42.8°</strong></div><div><span>VIBRATION</span><strong>0.04g</strong></div></div><div className="mock-chart"><svg viewBox="0 0 280 90" preserveAspectRatio="none" aria-hidden="true"><path d="M0 76L20 61L40 70L60 42L80 52L100 22L120 35L140 28L160 52L180 39L200 48L220 17L240 30L260 14L280 22" fill="none" stroke="currentColor" strokeWidth="2.5" vectorEffect="non-scaling-stroke" pathLength="1" /></svg></div><p className="mock-caption"><span className="signal" /> Simulated telemetry</p></div>}
      {project.theme === 'fashion' && <div className="mock-store"><div className="store-nav"><b>FH.</b><span>COLLECTION</span><ShoppingBag size={15} /></div><div className="store-grid">{['Everyday', 'Essentials', 'New arrivals'].map((name, i) => <div className="store-item" key={name}><div className={'garment garment-' + i}><svg viewBox="0 0 80 80" aria-hidden="true"><path d="M28 12L16 17L5 30L17 42L25 35V70H55V35L63 42L75 30L64 17L52 12C50 22 30 22 28 12Z" fill="currentColor" /></svg></div><span>{name}</span></div>)}</div></div>}
      {project.theme === 'finance' && <div className="mock-finance"><div className="finance-ring"><div><span>GOAL</span><strong>72%</strong></div></div><div className="finance-detail"><span>GOAL PLANNING</span><b>Make a plan.</b><div className="mock-meter"><i /></div><small>Illustrative progress</small></div></div>}
      {project.theme === 'crm' && <div className="mock-crm"><div className="mock-phone"><div className="phone-notch" /><p>Clients</p>{['Client records', 'Policy renewals', 'Reminders'].map(s => <div className="phone-row" key={s}><CheckCircle2 size={14} /><span>{s}</span></div>)}</div><div className="crm-caption"><LockKeyhole size={24} /><b>Organized.<br />Accessible.</b><small>Private project overview</small></div></div>}
    </div>
    <div className="visual-footer"><span>PRODUCT CONCEPT / ILLUSTRATIVE</span><span>0{Number(project.number)} — SM</span></div>
  </div>
}
function ProjectStory({ project, index }) {
  return <article className={'project-story ' + (index % 2 ? 'reverse' : '')}>
    <ProjectVisual project={project} />
    <div className="project-copy"><p className="kicker"><span>{project.number} /</span> {project.category}</p><h3>{project.title}</h3><h4>{project.question}</h4><p className="project-description">{project.description}</p><div className="feature-list">{project.features.map(f => <span key={f}><CheckCircle2 size={15} />{f}</span>)}</div><div className="tags">{project.stack.map(t => <span key={t}>{t}</span>)}</div><div className="project-links">{project.slug ? <External href={github + '/' + project.slug} className="text-link"><Github size={17} /> View source <ArrowUpRight size={16} /></External> : <External className="text-link" href={gmailCompose('Agent CRM inquiry')}><LockKeyhole size={16} /> Request an overview <ArrowUpRight size={16} /></External>}{project.demo && <External href={project.demo} className="text-link">Open demo <ArrowUpRight size={16} /></External>}</div></div>
  </article>
}
export default function App() {
  useStoryMotion()
  return <div className="site">
    <ReadingProgress />
    <a className="skip-link" href="#main">Skip to content</a>
    <header className="nav-wrap"><div className="nav-inner"><a className="brand" href="#top" aria-label="Satyam More home"><span className="brand-mark">s<span>.</span></span><span>Satyam More<small>SOFTWARE DEVELOPER</small></span></a><nav aria-label="Main navigation">{nav.map(([href, name]) => <a key={href} href={href}>{name}</a>)}</nav><a className="nav-cta" href="#contact">Let's talk <ArrowUpRight size={16} /></a></div></header>
    <main id="main">
      <section className="hero shell" id="top">
        <div className="hero-copy"><div className="availability"><span className="signal" /> OPEN TO PROJECT INQUIRIES <span className="availability-divider" /> INDIA</div><p className="hero-intro">Hi, I'm Satyam More.</p><h1>Ideas are easy.<br />Building is <em>the story.</em></h1><p className="hero-description">I'm a backend-focused developer turning complex problems into useful software — from the API underneath to the experience people actually use.</p><div className="hero-actions"><a className="button" href="#work">Explore my work <ArrowDown size={18} /></a><External className="button secondary" href={gmailCompose()}>Start a conversation <ArrowUpRight size={18} /></External></div><div className="hero-tech"><span>PYTHON</span><span>FASTAPI</span><span>REACT</span><span>AI SYSTEMS</span></div></div>
        <HeroArt />
      </section>
      <div className="scroll-cue shell"><span>THE STORY STARTS HERE</span><a href="#journey" aria-label="Scroll to my story"><ArrowDown size={20} /></a><span>SCROLL TO EXPLORE</span></div>

      <section className="chapter shell" id="journey">
        <Chapter number="01" label="THE BEGINNING" title={<>Curiosity became <em>code.</em></>} description="I started by learning how software works. What kept me interested was seeing how a few lines of logic could solve an actual problem." />
        <div className="journey-layout"><div className="journey-quote"><span className="quote-mark">“</span><p>Understanding why something works matters just as much as making it work.</p><span>MY APPROACH TO ENGINEERING</span></div><div className="timeline">
          <article><span className="timeline-dot" /><p className="kicker">THE FOUNDATION</p><h3>Bachelor of Computer Applications</h3><p>KBPIMSR, Satara · Completed</p><small>Learned programming, databases and web development.</small></article>
          <article><span className="timeline-dot" /><p className="kicker">LEARNING BY BUILDING</p><h3>Python full-stack internship</h3><p>Innovation Inc</p><small>Turned classroom concepts into practical software projects.</small></article>
          <article><span className="timeline-dot current" /><p className="kicker">THE NEXT CHAPTER</p><h3>Master of Computer Applications</h3><p>Government College of Engineering, Karad · Pursuing</p><small>Deepening my understanding of backend engineering and intelligent systems.</small></article>
        </div></div>
      </section>

      <section className="chapter shell" id="work">
        <Chapter number="02" label="THE BUILDING YEARS" title={<>Every project began <em>with a question.</em></>} description="These are independent projects and prototypes, not fictional client success stories. Each one reflects a problem I wanted to understand and a solution I wanted to build." />
        <div className="project-list">{projects.map((project, index) => <ProjectStory key={project.title} project={project} index={index} />)}</div>
        <div className="work-footer"><span>KEEP EXPLORING THE CODE</span><External href={github} className="text-link"><Github size={19} /> Visit my GitHub <ArrowUpRight size={17} /></External></div>
      </section>

      <section className="chapter shell" id="services">
        <Chapter number="03" label="WHAT I CAN DO FOR YOU" title={<>Your problem. <em>Our next build.</em></>} description="Whether you need a complete application or a focused backend integration, I approach the work as a series of practical decisions." />
        <div className="service-grid">{services.map(service => { const Icon = service.icon; return <article className="service-card" key={service.title}><div className="service-top"><Icon size={28} strokeWidth={1.5} /><span>{service.number}</span></div><h3>{service.title}</h3><p>{service.description}</p><a href="#contact" className="text-link" aria-label={'Discuss ' + service.title}>Let's discuss <ArrowRight size={17} /></a></article> })}</div>
        <div className="process"><p className="kicker">HOW I APPROACH A PROJECT</p><div className="process-grid">{[['01', 'Understand', 'Clarify the problem and what success should look like.'], ['02', 'Plan', 'Choose the right architecture and define the scope.'], ['03', 'Build', 'Implement, test and refine the solution.'], ['04', 'Deliver', 'Document the work and discuss the next steps.']].map(([n, t, d]) => <div key={n}><span>{n}</span><h4>{t}</h4><p>{d}</p></div>)}</div></div>
      </section>

      <section className="chapter shell" id="toolkit">
        <Chapter number="04" label="BEHIND THE SCENES" title={<>The tools change.<br /><em>The thinking stays.</em></>} description="A backend-first toolkit, complemented by frontend development, databases and applied AI." />
        <div className="toolkit-grid">{toolkit.map(([name, tech]) => <article key={name}><h3>{name}</h3><div className="tags">{tech.map(t => <span key={t}>{t}</span>)}</div></article>)}</div>
        <p className="learning-note">Continuous learning: IBM AI Fundamentals · Power BI bootcamp · Python full-stack training.</p>
      </section>

      <section className="contact shell" id="contact"><div className="contact-inner"><div className="chapter-marker"><span>05</span><span className="marker-line" /><span>THE NEXT CHAPTER</span></div><h2>What are we<br />building <em>next?</em></h2><p>Tell me about your idea, the problem you want to solve and the outcome you're looking for. Let's see what we can build together.</p><External className="button contact-button" href={gmailCompose()}><Mail size={19} /> Start a conversation <ArrowUpRight size={18} /></External><External className="contact-email" href={gmailCompose()}>{email}</External><div className="contact-social"><External href={github}><Github size={18} /> GitHub <ArrowUpRight size={14} /></External><External href={linkedin}><Linkedin size={18} /> LinkedIn <ArrowUpRight size={14} /></External></div></div></section>
    </main>
    <footer className="shell"><span>© {new Date().getFullYear()} Satyam More</span><span>Designed around a story. Built with code.</span><a href="#top">Back to top ↑</a></footer>
  </div>
}
