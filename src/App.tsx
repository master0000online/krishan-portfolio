
import './App.css'
import profile from './assets/profile.webp'

const skills = [
  { title: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React'] },
  { title: 'Programming', items: ['Java', 'Python', 'C'] },
  { title: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Figma'] },
  { title: 'Backend & Cloud', items: ['Node.js', 'REST APIs', 'Cloud Fundamentals'] },
  { title: 'Database', items: ['MySQL', 'MongoDB'] },
  { title: 'Currently Learning', items: ['Flutter', 'AI', 'Blockchain'] },
]


const projects = [
  {
    number: '01',
    category: 'BLOCKCHAIN',
    title: 'Real World Asset Tokenization Platform',
    description:
      'A platform concept for tokenizing real-world assets on EVM chains, with a focus on asset ownership and digital asset management.',
    image: 'project-one',
    tags: ['Solidity', 'Next.js', 'Ethereum', 'PostgreSQL'],
    status: 'IN PROGRESS',
    featured: true,
  },
  {
    number: '02',
    category: 'BLOCKCHAIN',
    title: 'Blockchain Asset Marketplace',
    description:
      'An NFT and tokenized-asset marketplace concept exploring on-chain transactions and digital asset trading.',
    image: 'project-two',
    tags: ['Solidity', 'React', 'The Graph', 'IPFS'],
    status: 'IN PROGRESS',
    featured: false,
  },
  {
    number: '03',
    category: 'MOBILE DEVELOPMENT',
    title: 'React Native E-Commerce App',
    description:
      'A cross-platform e-commerce application project exploring mobile shopping experiences and payment integration.',
    image: 'project-three',
    tags: ['React Native', 'Stripe', 'Redux', 'Node.js'],
    status: 'IN PROGRESS',
    featured: false,
  },
  {
    number: '04',
    category: 'MOBILE DEVELOPMENT',
    title: 'Flutter Task Management System',
    description:
      'A productivity application project focused on task organization and cross-platform mobile development.',
    image: 'project-four',
    tags: ['Flutter', 'Firebase', 'Riverpod'],
    status: 'IN PROGRESS',
    featured: false,
  },
  {
    number: '05',
    category: 'AI & WEB DEVELOPMENT',
    title: 'AI-Powered Business Dashboard',
    description:
      'An analytics dashboard project exploring business data visualization and AI-powered insights.',
    image: 'project-five',
    tags: ['Next.js', 'Python', 'FastAPI', 'AI'],
    status: 'IN PROGRESS',
    featured: false,
  },
]


function App() {
  return (
    <>
      
<nav className="navbar">
  <a className="brand brand-group" href="#home">
    <span className="brand-mark">KM</span>
    <span className="brand-name">Krishan</span>
  </a>

  <div className="nav-links">
    <a href="#about">About</a>
    <a href="#skills">Skills</a>
    <a href="#projects">Projects</a>
    <a href="#education">Education</a>
    <a href="#contact">Contact</a>
  </div>

  <a className="nav-contact" href="#contact">
    Hire me ↗
  </a>
</nav>

      <main>
        <section className="hero container" id="home">
  <div className="hero-content">

    <div className="status">
      <span className="status-dot" />
      Available for new projects
    </div>

    <h1>
      Krishan
      <br />
      <span>Madushanka</span>
    </h1>

    <h2>
      IT Undergraduate · Aspiring Software Developer
    </h2>

    <p className="hero-description">
      Passionate about building modern digital experiences,
      exploring emerging technologies and solving real-world
      problems through software development.
    </p>

    <div className="hero-actions">
      <a className="button-primary" href="#projects">
        ↓ View My Projects
      </a>

      <a className="button-secondary" href="#projects">
        View Projects ↗
      </a>

      <a className="hero-contact-link" href="#contact">
        Contact me
      </a>
    </div>

  </div>

  <div className="hero-profile">
    <div className="profile-glow" />

    <div className="profile-frame">

      <div className="profile-photo-wrap">
        <img
          src={profile}
          alt="Krishan Madushanka"
          className="profile-image"
        />

        <div className="profile-project-label">
          <small></small>
          <h3></h3>
        </div>
      </div>

      <div className="profile-stats">
        <div>
          <strong>IT</strong>
          <small>UNDERGRADUATE</small>
        </div>

        <div>
          <strong>5+</strong>
          <small>PROJECTS</small>
        </div>

        <div>
          <strong>20+</strong>
          <small>TECH STACK</small>
        </div>
      </div>

    </div>
  </div>
</section>

        
<section className="about section" id="about">
  <div className="container">
    <p className="section-kicker">01 — ABOUT ME</p>

    <h2 className="about-heading">
      Building my journey in technology,
      <br />
      <span>one project at a time.</span>
    </h2>

    <p className="section-intro about-intro">
      I'm an Information Technology undergraduate at the Open University
      of Sri Lanka, passionate about software development and exploring
      technologies that solve real-world problems.
    </p>

    <div className="about-grid">
      <div className="about-column">
        <h3>SUMMARY</h3>
        <p>
          I enjoy developing my skills in web development, programming
          and modern application technologies. Through personal projects
          and academic work, I'm building a strong foundation in software
          development.
        </p>
        <p>
          I'm curious about how technology can turn ideas into useful
          digital products. I value continuous learning, problem solving
          and writing clear, maintainable code.
        </p>
      </div>

      <div className="about-column career-column">
        <h3>CAREER GOALS</h3>
        <p>
          My goal is to grow as a software developer, gain practical
          industry experience and contribute to meaningful technology
          projects.
        </p>

        <div className="goal-list">
          <div className="goal-item">
            <span>Build modern web applications</span>
            <span className="goal-line"><i /></span>
          </div>
          <div className="goal-item">
            <span>Develop cross-platform mobile apps</span>
            <span className="goal-line"><i /></span>
          </div>
          <div className="goal-item">
            <span>Explore AI and blockchain technologies</span>
            <span className="goal-line"><i /></span>
          </div>
        </div>
      </div>

      <div className="about-column focus-column">
        <h3>FOCUS AREAS</h3>

        <ul className="focus-list">
          <li><span className="focus-icon">▣</span> Web Development</li>
          <li><span className="focus-icon">&lt;/&gt;</span> React & TypeScript</li>
          <li><span className="focus-icon">▱</span> Mobile App Development</li>
          <li><span className="focus-icon">◇</span> Flutter</li>
          <li><span className="focus-icon">⬡</span> Blockchain Development</li>
          <li><span className="focus-icon">✧</span> AI & Cloud Technologies</li>
        </ul>
      </div>
    </div>
  </div>
</section>


        <section className="section skills-section" id="skills">
          <div className="container">
            <p className="section-kicker">02 — TECHNICAL EXPERTISE</p>
            <h2>Tools I reach for, <span>daily.</span></h2>
            <p className="section-intro">
              Technologies and tools I have worked with or am currently exploring.
            </p>
            <div className="skills-grid">
              {skills.map((group) => (
                <article className="skill-card" key={group.title}>
                  <span className="card-icon">✳</span>
                  <h3>{group.title}</h3>
                  <div className="tags">
                    {group.items.map((item) => <span key={item}>{item}</span>)}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        
<section className="section projects-section" id="projects">
  <div className="container">
    <p className="section-kicker">03 — SELECTED WORK</p>
    <h2>Projects I'm <span>building.</span></h2>
    <p className="section-intro">
      A collection of my ongoing development projects, experiments
      and ideas.
    </p>

    <div className="projects-grid">
      {projects.map((project) => (
        <article
          className={`project-card ${project.featured ? 'featured-project' : ''}`}
          key={project.number}
        >
          <div className={`project-visual ${project.image}`}>
            <span className="project-number">{project.number}</span>
            <span className="visual-symbol">✧</span>
            <span className="visual-caption">PROJECT {project.number}</span>
          </div>

          <div className="project-info">
            <div className="project-meta">
              <p className="project-category">{project.category}</p>
              <span className="project-status">{project.status}</span>
            </div>

            <h3>{project.title}</h3>
            <p className="project-description">{project.description}</p>

            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <a
              href="https://github.com/Krishan517"
              target="_blank"
              rel="noreferrer"
            >
              GitHub Profile ↗
            </a>
          </div>
        </article>
      ))}
    </div>
  </div>
</section>


        <section className="section education-section" id="education">
          <div className="container">
            <p className="section-kicker">04 — EDUCATION</p>
            <h2>My learning <span>journey.</span></h2>
            <article className="education-card">
              <div className="education-icon">ED</div>
              <div>
                <h3>Bachelor of Science in Information Technology</h3>
                <p>The Open University of Sri Lanka</p>
                <span>Undergraduate · Currently studying</span>
              </div>
            </article>
          </div>
        </section>

        
<section className="section contact-section" id="contact">
  <div className="container">
    <p className="section-kicker">05 — GET IN TOUCH</p>

    <h2>Let's build something <span>great.</span></h2>

    <p className="section-intro">
      Open to collaboration, technology discussions and exciting projects.
      Feel free to get in touch.
    </p>

    <div className="contact-grid">
      <form className="contact-form" onSubmit={(e) => {
        e.preventDefault()
        alert('Backend connection will be added next.')
      }}>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="contact-name">NAME</label>
            <input id="contact-name" name="name" placeholder="Your name" required />
          </div>
          <div className="form-group">
            <label htmlFor="contact-email">EMAIL</label>
            <input id="contact-email" name="email" type="email" placeholder="you@example.com" required />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="contact-subject">SUBJECT</label>
          <input id="contact-subject" name="subject" placeholder="Project, role or idea" required />
        </div>

        <div className="form-group">
          <label htmlFor="contact-message">MESSAGE</label>
          <textarea id="contact-message" name="message" rows={6} placeholder="Tell me about your idea..." required />
        </div>

        <button type="submit" className="button-primary">
          ↗ Send Message
        </button>
      </form>

      <div className="contact-details">
        <a href="mailto:krishaanmadusanka0@gmail.com" className="contact-item">
          <span className="contact-icon">✉</span>
          <span><small>EMAIL</small><strong>krishaanmadusanka0@gmail.com</strong></span>
          <span>↗</span>
        </a>

        <a href="tel:+94714349873" className="contact-item">
          <span className="contact-icon">☎</span>
          <span><small>PHONE</small><strong>071 434 9873</strong></span>
          <span>↗</span>
        </a>

        <div className="contact-item">
          <span className="contact-icon">⌖</span>
          <span><small>LOCATION</small><strong>Avissawella, Sri Lanka · Remote</strong></span>
        </div>

        <a href="https://www.linkedin.com/in/krishan-madhushanka-516503329" target="_blank" rel="noreferrer" className="contact-item">
          <span className="contact-icon">in</span>
          <span><small>LINKEDIN</small><strong>LinkedIn Profile</strong></span>
          <span>↗</span>
        </a>

        <a href="https://github.com/Krishan517" target="_blank" rel="noreferrer" className="contact-item">
          <span className="contact-icon">⌘</span>
          <span><small>GITHUB</small><strong>github.com/Krishan517</strong></span>
          <span>↗</span>
        </a>

        <a href="https://stackoverflow.com/users/33341771/krishaan-madhushanka" target="_blank" rel="noreferrer" className="contact-item">
          <span className="contact-icon">&lt;/&gt;</span>
          <span><small>STACK OVERFLOW</small><strong>View my profile</strong></span>
          <span>↗</span>
        </a>
      </div>
    </div>
  </div>
</section>


      </main>

      <footer className="footer">
        <a className="brand" href="#home">KM<span>.</span></a>
        <p>Designed & built by Krishan Madushanka.</p>
        <span>© 2026</span>
      </footer>
    </>
  )
}

export default App
