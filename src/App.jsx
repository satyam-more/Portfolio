import { useState, useEffect } from 'react'
import { Code2, Atom, Terminal,
  Database, Zap, TrendingUp,
  Github, Linkedin, Mail, Phone, MapPin,
  GraduationCap, Award
} from 'lucide-react'
// photo removed — using code-art design panel instead

export default function App() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('hero')
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({
    name: '', email: '',
    subject: '',
    message: ''
  })

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)

      // TODO: maybe debounce this later if perf issues
      const sections = ['hero', 'about', 'skills', 'projects', 'contact']
      const offset = window.scrollY + 160

      for (let i = 0; i < sections.length; i++) {
        const el = document.getElementById(sections[i])
        if (!el) continue
        if (offset >= el.offsetTop && offset < el.offsetTop + el.offsetHeight) {
          setActive(sections[i])
          break
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  function scrollTo(id) {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
    setActive(id)
  }

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // TODO: hook up emailjs or formspree here
    setSent(true)
    setTimeout(() => {
      setSent(false)
      setForm({ name: '', email: '', subject: '', message: '' })
    }, 3000)
  }

  const navLinks = [
    { id: 'hero', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'contact', label: 'Contact' },
  ]

  // skills list - might add more later
  const skills = [
    { icon: <Code2 size={24} />, name: 'Python' },
    { icon: <Atom size={24} />, name: 'React' },
    { icon: <Terminal size={24} />, name: 'Flask' },
    { icon: <Database size={24} />, name: 'MySQL' },
    { icon: <Zap size={24} />, name: 'WebSockets' },
    { icon: <TrendingUp size={24} />, name: 'Power BI' },
  ]

  const projects = [
    {
      file: 'finance_model.py',
      code: `@app.route('/api/predict', methods=['POST'])\ndef predict_feasibility():\n    data = request.get_json()\n    pred = model.predict(X_new)\n    return jsonify({'feasibility': pred})`,
      bars: [45, 70, 85, 60, 92, 78],
      title: 'Smart Finance Manager',
      desc: 'Full-stack personal finance app with ML goal feasibility prediction (Decision Tree Regressor), financial metrics calculation (DTI, Savings Rate), and portfolio allocation recommendations.',
      tags: ['React 19', 'Flask', 'Scikit-Learn', 'MySQL', 'Pandas'],
      href: 'https://github.com/satyam-more/Smart-Finance-Manager',
    },
    {
      file: 'fashion-hub-server.js',
      code: `router.get('/products',\nasync (req, res) => {\n  const p = await db.get();\n  res.json(p);\n});`,
      bars: [40, 65, 85, 50, 72, 58],
      title: 'Fashion-Hub',
      desc: 'Full-stack e-commerce app — Node.js, React (Vite) & SQL. CRUD ops for products, users and categories via RESTful APIs.',
      tags: ['React (Vite)', 'Node.js', 'SQL'],
      href: 'https://github.com/satyam-more/Fashion-Hub',
    },
  ]

  return (
    <>
      <header className={scrolled ? 'scrolled' : ''}>
        <div className="logo" onClick={() => scrollTo('hero')}>
          Satyam's Portfolio
        </div>
        <nav>
          <ul>
            {navLinks.map(({ id, label }) => (
              <li key={id}>
                <a
                  href={`#${id}`}
                  className={active === id ? 'active' : ''}
                  onClick={e => { e.preventDefault(); scrollTo(id) }}
                >
                  {label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      {/* hero section */}
      <section id="hero" className="hero">
        <div className="hero-left">
          <span className="hero-eyebrow">Satyam Shankar More</span>
          <h1 className="hero-title">
            Software<br />
            <span className="line2">Developer</span>
          </h1>
          <p className="hero-desc">
            Crafting scalable code with precise attention to detail,
            like a well-chosen accessory.
          </p>
          {/* tried using Link here but this is single page so whatever */}
          <button className="btn-outline" onClick={() => scrollTo('projects')}>
            View My Projects
          </button>
        </div>

        <div className="hero-right">
          <div className="hero-editor">
            {/* title bar */}
            <div className="editor-bar">
              <span className="ed-dot ed-r" />
              <span className="ed-dot ed-y" />
              <span className="ed-dot ed-g" />
              <span className="editor-filename">portfolio.py</span>
            </div>
            {/* code body */}
            <div className="editor-body">
              <div className="ed-line">
                <span className="ed-ln">1</span>
                <code><span className="ed-kw">def </span><span className="ed-fn">greet</span><span className="ed-pu">():</span></code>
              </div>
              <div className="ed-line">
                <span className="ed-ln">2</span>
                <code><span className="ed-var">  name  </span><span className="ed-op">= </span><span className="ed-str">"Satyam"</span></code>
              </div>
              <div className="ed-line">
                <span className="ed-ln">3</span>
                <code><span className="ed-var">  role  </span><span className="ed-op">= </span><span className="ed-str">"Developer"</span></code>
              </div>
              <div className="ed-line">
                <span className="ed-ln">4</span>
                <code><span className="ed-var">  stack </span><span className="ed-op">= </span><span className="ed-pu">[</span><span className="ed-str">"Python"</span><span className="ed-pu">, </span><span className="ed-str">"React"</span><span className="ed-pu">]</span></code>
              </div>
              <div className="ed-line">
                <span className="ed-ln">5</span>
                <code>&nbsp;</code>
              </div>
              <div className="ed-line ed-active">
                <span className="ed-ln">6</span>
                <code><span className="ed-kw">  return </span><span className="ed-var">name</span><span className="ed-cursor" /></code>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="content">
        {/* about + skills row */}
        <div id="about" className="row-two">

          <div className="card">
            <h2 className="card-title">About Me</h2>
            <div className="about-inner">
              <div className="about-body">
                <p>
                  Like the patterns of my favourite checkered shirt, I find beauty
                  in organised complexity. My work is as precise as a well-calibrated
                  timepiece.
                </p>
                <p>
                  Final-year BCA student at CSMU Kolhapur specialising in Python,
                  Flask backends, MySQL, real-time WebSocket systems and React.js
                  frontends. IBM-certified in AI Fundamentals.
                </p>
              </div>
            </div>
          </div>

          <div id="skills" className="card">
            <h2 className="card-title">Skills</h2>
            <div className="skills-grid">
              {skills.map(s => (
                <div key={s.name} className="skill-chip">
                  {s.icon}
                  <span>{s.name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* projects */}
        <div id="projects" className="card" style={{ padding: '2.2rem 2.5rem' }}>
          <h2 className="card-title">Projects</h2>
          <div className="projects-grid">
            {projects.map(p => (
              <div
                key={p.title}
                className="proj-card"
                onClick={() => window.open(p.href, '_blank')}
              >
                <div className="proj-screen">
                  <div className="proj-window">
                    <div className="proj-win-bar">
                      <div className="wd wd-r" />
                      <div className="wd wd-y" />
                      <div className="wd wd-g" />
                      <span className="proj-win-title">{p.file}</span>
                    </div>
                    <div className="proj-win-body">
                      <pre className="proj-code">{p.code}</pre>
                      <div className="proj-bars">
                        {p.bars.map((h, i) => (
                          <div key={i} className="proj-bar" style={{ height: `${h}%` }} />
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="proj-info">
                  <div className="proj-title">{p.title}</div>
                  <div className="proj-desc">{p.desc}</div>
                  <div className="proj-tags">
                    {p.tags.map(t => (
                      <span key={t} className="proj-tag">{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* edu + certs */}
        <div className="edu-cert-grid">
          <div className="card">
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
              <GraduationCap size={20} style={{ color: 'var(--pink)' }} /> Education
            </h2>
            <div className="timeline">
              <div className="tl-item">
                <div className="tl-title">Bachelor's in Computer Application (BCA)</div>
                <div className="tl-sub">Chhatrapati Shivaji Maharaj University, Kolhapur</div>
                <div className="tl-date">2023 – 2026 · Final Year</div>
              </div>
              <div className="tl-item" style={{ borderLeftColor: 'var(--purple)' }}>
                <div className="tl-title">HSC (12th Grade)</div>
                <div className="tl-sub">Maharashtra State Board</div>
                <div className="tl-date">Completed 2023</div>
              </div>
            </div>
          </div>

          <div className="card">
            <h2 className="card-title" style={{ display: 'flex', alignItems: 'center', gap: '.5rem' }}>
              <Award size={20} style={{ color: 'var(--purple)' }} /> Certifications
            </h2>
            <div className="cert-list">
              <div className="cert-item">
                <div className="cert-name">AI Fundamentals</div>
                <div className="cert-body">IBM &nbsp;·&nbsp; December 2025</div>
              </div>
              <div className="cert-item">
                <div className="cert-name">Power BI Bootcamp</div>
                <div className="cert-body">Govt. College of Engineering, Karad &nbsp;·&nbsp; June 2025</div>
              </div>
              <div className="cert-item">
                <div className="cert-name">Python Full Stack Web Development</div>
                <div className="cert-body">VTCC &nbsp;·&nbsp; Dec 2025 – May 2026</div>
                <div className="cert-tag">Python · SQL · Power BI · Tableau · ML</div>
              </div>
            </div>
          </div>
        </div>

        {/* contact section */}
        <div id="contact" className="card">
          <h2 className="card-title">Get In Touch</h2>
          <div className="contact-grid">
            <div className="contact-left">
              <div>
                <h3>Let's Collaborate</h3>
                <p style={{ marginTop: '.6rem' }}>
                  Open to internships, freelance projects, and full-time opportunities.
                  Whether it's full-stack APIs, data dashboards, or cloud integrations —
                  feel free to reach out!
                </p>
              </div>

              <div className="contact-items">
                <div className="contact-row">
                  <div className="contact-icon"><Mail size={17} /></div>
                  <div className="contact-text">
                    <h5>Email</h5>
                    <p>satyammore06@gmail.com</p>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon"><Phone size={17} /></div>
                  <div className="contact-text">
                    <h5>Phone</h5>
                    <p>+91 9021679551</p>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon"><MapPin size={17} /></div>
                  <div className="contact-text">
                    <h5>Location</h5>
                    <p>Satara, Maharashtra</p>
                  </div>
                </div>
              </div>

              <div className="socials">
                <a href="https://github.com/satyam-more" target="_blank" rel="noreferrer" className="soc-btn">
                  <Github size={16} />
                </a>
                <a href="https://www.linkedin.com/in/satyam-more-2a084b332/" target="_blank" rel="noreferrer" className="soc-btn">
                  <Linkedin size={16} />
                </a>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="contact-form card" style={{ padding: '1.8rem 2rem', gap: '1rem' }}>
              <div className="fgroup">
                <label htmlFor="cf-name">Name</label>
                <input id="cf-name" name="name" value={form.name} onChange={handleChange} required className="finput" />
              </div>
              <div className="fgroup">
                <label htmlFor="cf-email">Email</label>
                <input id="cf-email" name="email" type="email" value={form.email} onChange={handleChange} required className="finput" />
              </div>
              <div className="fgroup">
                <label htmlFor="cf-subject">Subject</label>
                <input id="cf-subject" name="subject" value={form.subject} onChange={handleChange} required className="finput" />
              </div>
              <div className="fgroup">
                <label htmlFor="cf-msg">Message</label>
                <textarea id="cf-msg" name="message" value={form.message} onChange={handleChange} required className="ftextarea" />
              </div>
              <button type="submit" className="btn-submit">
                {sent ? 'Message Sent! 🎉' : 'Send Message'}
              </button>
            </form>
          </div>
        </div>

      </main>
    </>
  )
}
