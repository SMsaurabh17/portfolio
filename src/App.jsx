import React from 'react'

const projects = [
  {
    title: "OrangeHRM Testing",
    description:
      "Performed Manual Testing and Cypress Automation for Login, Dashboard, Leave Module, and Employee Management.",
    link: "https://github.com/SMsaurabh17"
  },
  {
    title: "SauceDemo Automation",
    description:
      "Automated Login, Product Purchase, Cart Validation, and Checkout using Cypress with Page Object Model.",
    link: "https://github.com/SMsaurabh17"
  },
]

const skills = [
  "Manual Testing",
  "Automation Testing",
  "Cypress",
  "Selenium",
  "JavaScript",
  "SQL",
  "MySQL",
  "API Testing",
  "Postman",
  "Git",
  "GitHub",
  "HTML",
  "CSS",
  "Agile",
  "Python"
]

function App() {
  return (
    <div className="app-shell">
      <header className="topbar">
        <strong>Portfolio</strong>
        <nav>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div>
            {/* --- Profile Image Added Here --- */}
            <div className="profile-image-container" style={{ marginBottom: '1.5rem' }}>
              <img 
                src="profile.png" /* Replace with your actual image path or URL */
                alt="Saurabh Mahajan" 
                style={{
                  width: '150px',
                  height: '150px',
                  borderRadius: '50%',
                  objectFit: 'cover',
                  border: '2px solid var(--color-accent-primary, #a855f7)',
                  boxShadow: '0 0 25px rgba(168, 85, 247, 0.4)'
                }}
              />
            </div>

            <p className="eyebrow">Hi there, I am</p>
            <h1>Saurabh Mahajan</h1>
            <p className="subtitle">
              Software QA Engineer skilled in Manual Testing, Automation Testing,
              Cypress, Selenium, API Testing, SQL, Agile Methodology, and Defect
              Tracking. Passionate about delivering bug-free applications and
              continuously improving software quality.
            </p>
              
            <div className="hero-actions">
              <a href="#projects" className="button">View Work</a>
              <a href="#contact" className="button button-secondary">Get in Touch</a>
              <a href="https://www.linkedin.com/in/saurabh-mahajan-b5238a1b3/"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >View LinkedIn</a>
              <a href="https://github.com/SMsaurabh17"
                target="_blank"
                rel="noopener noreferrer"
                className="button button-secondary"
              >
                View GitHub
              </a>
              <a href="Saurabh_Resume.pdf" download className="button button-secondary">Download Resume</a>
            </div>
          </div>
        </section>

        <section className="panel" id="about">
          <h2>About Me</h2>
          <p>
            I am a Software QA Engineer with knowledge of Manual Testing,
            Functional Testing, Regression Testing, Smoke Testing, API Testing,
            SQL, Selenium, and Cypress Automation. I enjoy finding defects,
            improving software quality, and learning new technologies.
          </p>
        </section>

        <section className="panel" id="skills">
          <h2>Skills</h2>
          <div className="skill-grid">
            {skills.map((skill) => (
              <span key={skill} className="skill-pill">{skill}</span>
            ))}
          </div>
        </section>

        <section className="panel" id="projects">
          <h2>Featured Projects</h2>
          <div className="project-grid">
            {projects.map((project) => (
              <article key={project.title} className="project-card">
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <a href={project.link}>Explore</a>
              </article>
            ))}
          </div>
        </section>

        <section className="panel" id="contact">
          <div className="contact-card">
            <h2>Contact</h2>
            <p>Ready to work together? Send a message and I&apos;ll get back to you soon.</p>
            <a href="mailto:mahajansaurabh632@gmail.com" className="button">Email Me</a>
          </div>
        </section>
      </main>
      <footer>
        <p>© 2026 Saurabh Mahajan. All Rights Reserved.</p>
      </footer>
    </div>
  )
}

export default App