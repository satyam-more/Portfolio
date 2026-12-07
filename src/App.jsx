const email = 'satyammore06@gmail.com'
const github = 'https://github.com/satyam-more'
const linkedin = 'https://www.linkedin.com/in/satyam-more-2a084b332/'

const projects = [
  { title: 'SysPilot', category: '01 / AI & SYSTEM TOOLS', description: 'A natural-language system health assistant with 39 MCP diagnostic tools and approval-gated fixes.', stack: 'Python · MCP · React · TypeScript', slug: 'SysPilot', visual: 'MCP · DIAGNOSTICS', flow: 'User question → Tool call → Safe response' },
  { title: 'Stream Monitor', category: '02 / REAL-TIME SYSTEMS', description: 'IoT telemetry dashboard with live WebSocket streaming, threshold alerts and a REST API.', stack: 'FastAPI · React · MongoDB · WebSocket', slug: 'stream-monitor', visual: 'LIVE TELEMETRY', flow: 'Simulator → WebSocket → Dashboard' },
  { title: 'Fashion Hub', category: '03 / E-COMMERCE', description: 'Retail storefront and admin panel with catalog, orders, reviews and appointment booking.', stack: 'React · Node.js · Express · MySQL', slug: 'Fashion-Hub' },
  { title: 'Smart Finance Manager', category: '04 / ML APPLICATION', description: 'Personal finance and savings goal planner with ML-based feasibility prediction.', stack: 'Flask · React · MySQL · scikit-learn', slug: 'Smart-Finance-Manager' },
  { title: 'Pangat', category: '05 / SAAS PRODUCT', description: 'Mess and tiffin discovery, subscription and management platform for local food businesses.', stack: 'SaaS · Subscription workflows' },
  { title: 'Agent CRM', category: '06 / MOBILE & BUSINESS TOOLS', description: 'Android CRM for insurance agents with client records, policy tracking and reminders.', stack: 'Java · Android · Firebase' },
  { title: 'Portfolio', category: '07 / WEB EXPERIENCE', description: 'A personal portfolio website presenting projects, technical skills and contact information.', stack: 'React · Vite · CSS', slug: 'Portfolio' },
]

const services = [
  { title: 'Backend & APIs', description: 'REST APIs, authentication, databases and business logic that connect your product.' },
  { title: 'Web applications', description: 'Responsive business websites, dashboards, storefronts and admin tools.' },
  { title: 'AI & automation', description: 'Integrate AI capabilities, automate repetitive tasks and build practical internal tools.' },
]

const toolkit = [
  ['BACKEND', 'Python · FastAPI · Flask · Node.js · Express'],
  ['FRONTEND', 'React · TypeScript · JavaScript · HTML / CSS'],
  ['DATA & INFRA', 'MySQL · MongoDB · Git · Docker · Linux'],
  ['AI & AUTOMATION', 'MCP · scikit-learn · LLM integration'],
]

function Button({ href, children, secondary = false }) {
  return <a className={secondary ? 'button button-secondary' : 'button'} href={href}>{children}</a>
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{label}</p>
      <h2>{title}</h2>
      <p className="section-description">{description}</p>
    </div>
  )
}

function ProjectCard({ project, featured = false }) {
  const { title, category, description, stack, slug, visual, flow } = project
  return (
    <article className={featured ? 'project-card featured-card' : 'project-card archive-card'}>
      {featured && (
        <div className="architecture">
          <p className="eyebrow">{visual}</p>
          <hr />
          <p className="architecture-flow">{flow}</p>
          <p className="architecture-caption">Architecture concept</p>
        </div>
      )}
      <p className="eyebrow project-category">{category}</p>
      <h3>{title}</h3>
      <p className="project-description">{description}</p>
      <p className="project-stack">{stack}</p>
      {!featured && <hr />}
      {slug ? (
        <a className="project-link" href={github + '/' + slug} target="_blank" rel="noopener noreferrer" aria-label={'View ' + title + ' on GitHub'}>
          {featured ? 'View GitHub project' : 'Public source on GitHub'}
        </a>
      ) : (
        <a className="project-link" href={'mailto:' + email + '?subject=' + encodeURIComponent('Project inquiry: ' + title)}>Private repository · ask for overview</a>
      )}
    </article>
  )
}

function SystemPanel() {
  return (
    <aside className="system-panel" aria-label="Developer profile and architecture concept">
      <p className="eyebrow">● &nbsp; SYSTEMS / BUILT WITH PURPOSE</p>
      <hr />
      <p className="system-command">&gt; &nbsp;satyam.init()</p>
      <div className="system-details">
        <p>developer: &nbsp; backend &amp; full-stack</p>
        <p>focus: &nbsp; APIs / automation / AI</p>
        <p>location: &nbsp; Maharashtra, India</p>
      </div>
      <hr />
      <div className="pipeline-block">
        <div className="pipeline" aria-label="Request to API to data">
          <span className="tag">REQUEST</span><span aria-hidden="true">→</span>
          <span className="tag">API</span><span aria-hidden="true">→</span>
          <span className="tag">DATA</span>
        </div>
        <p>Clean interfaces. Thoughtful logic. Useful products.</p>
      </div>
    </aside>
  )
}

export default function App() {
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#hero" aria-label="Satyam More home">satyam.more</a>
        <nav aria-label="Main navigation">
          <a href="#projects">Work</a>
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <Button href="#contact"><span className="desktop-label">Let's talk</span><span className="mobile-label">Contact</span></Button>
      </header>

      <main id="main">
        <section className="hero section" id="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="availability"><span className="status-dot" aria-hidden="true" /> OPEN TO PROJECT INQUIRIES</p>
            <h1 id="hero-title">I build software<br className="hero-break" /> that solves real<br className="hero-break" /> problems.</h1>
            <p className="hero-description">I'm Satyam More, a backend-focused developer building web applications, APIs and intelligent tools for businesses and individuals.</p>
            <div className="hero-actions">
              <Button href="#contact">Discuss a project</Button>
              <Button href="#projects" secondary>Explore my work</Button>
            </div>
          </div>
          <SystemPanel />
        </section>

        <section className="section" id="projects">
          <SectionHeading label="01 / SELECTED WORK" title="Real projects. Real capabilities." description="Explore software I've built across AI, telemetry, commerce and business workflows." />
          <div className="featured-grid">{projects.slice(0, 2).map(project => <ProjectCard key={project.title} project={project} featured />)}</div>
          <p className="eyebrow archive-heading">MORE PROJECTS / REPOSITORY ARCHIVE</p>
          <div className="archive-grid">{projects.slice(2).map(project => <ProjectCard key={project.title} project={project} />)}</div>
          <p className="archive-note">All {projects.length} repositories represented. Private projects are presented as summaries only.</p>
        </section>

        <section className="section" id="services">
          <SectionHeading label="02 / WHAT I CAN BUILD" title="From idea to working software." description="Choose a focused engagement or combine capabilities for a complete web product." />
          <div className="service-grid">
            {services.map((service, index) => (
              <article className="service-card" key={service.title}>
                <p className="eyebrow">{String(index + 1).padStart(2, '0')} /</p>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section toolkit" id="skills">
          <SectionHeading label="03 / TOOLKIT" title="The tools behind the work." description="A backend-first toolkit, with the frontend and data skills to deliver complete products." />
          {toolkit.map(([label, skills]) => (
            <div className="toolkit-row" key={label}>
              <p className="eyebrow">{label}</p>
              <p className="toolkit-skills">{skills}</p>
            </div>
          ))}
        </section>

        <section className="section" id="about">
          <SectionHeading label="04 / ABOUT" title="A curious builder. A practical engineer." description="Based in Maharashtra, I enjoy turning complex technical ideas into software people can actually use. I’m pursuing my MCA while building hands-on projects." />
          <div className="education-card">
            <p className="eyebrow">EDUCATION</p>
            <h3>Master of Computer Applications (MCA) · Pursuing</h3>
            <p>Government College of Engineering, Karad</p>
            <hr />
            <h3>Bachelor of Computer Applications (BCA) · Completed</h3>
            <p>KBPIMSR, Satara</p>
            <hr />
            <p className="eyebrow">EXPERIENCE &amp; LEARNING</p>
            <h4>Python full-stack development internship · Innovation Inc</h4>
            <p className="learning">IBM AI Fundamentals · Power BI bootcamp · Python full-stack training</p>
          </div>
        </section>

        <section className="contact" id="contact">
          <p className="eyebrow">05 / LET'S BUILD SOMETHING</p>
          <h2>Have a project in mind?</h2>
          <p className="contact-description">Tell me what you need, what problem you're solving and your ideal timeline. We can discuss a practical next step.</p>
          <a className="email-button" href={'mailto:' + email}>{email}</a>
          <div className="social-links">
            <a href={github} target="_blank" rel="noopener noreferrer">GitHub / satyam-more</a>
            <a href={linkedin} target="_blank" rel="noopener noreferrer">LinkedIn / Satyam More</a>
          </div>
        </section>
      </main>
      <footer>© Satyam More · Developer portfolio</footer>
    </div>
  )
}
