
import { useState } from 'react'
import './App.css'

const templates = [
  {
    name: 'Developer Portfolio',
    category: 'TECHNOLOGY',
    style: 'developer',
    description: 'A clean and modern portfolio for developers.',
    color: 'purple',
  },
  {
    name: 'Creative Portfolio',
    category: 'CREATIVE',
    style: 'creative',
    description: 'Showcase your creativity and personal projects.',
    color: 'pink',
  },
  {
    name: 'Professional Portfolio',
    category: 'PROFESSIONAL',
    style: 'professional',
    description: 'A professional design for your career journey.',
    color: 'blue',
  },
]

function App() {
  const [showForm, setShowForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const [formData, setFormData] = useState({
    name: '',
    title: '',
    email: '',
    about: '',
    education: '',
    skills: '',
    project: '',
    experience: '',
  })

  const scrollToTemplates = () => {
    document.getElementById('templates')?.scrollIntoView({
      behavior: 'smooth',
    })
  }

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  // Portfolio creation form
  if (showForm) {
    return (
      <div className="form-page">
        <nav className="navbar">
          <a
            className="logo"
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              setShowForm(false)
              setSubmitted(false)
            }}
          >
            <span className="logo-icon">P</span>
            Portify<span className="logo-dot">.</span>
          </a>

          <button
            className="nav-button"
            onClick={() => {
              setShowForm(false)
              setSubmitted(false)
            }}
          >
            ← Back to Home
          </button>
        </nav>

        <div className="builder-container">
          <div className="section-heading">
            <span className="eyebrow">LET'S GET STARTED</span>
            <h2>Create Your Portfolio</h2>
            <p>Enter your details to build your professional profile.</p>
          </div>

          {submitted ? (
            <div className="success-card">
              <h2>🎉 Your Details Are Submitted!</h2>
              <p>Welcome, {formData.name}!</p>
              <p>Your portfolio information has been collected successfully.</p>

              <button
                className="primary-button"
                onClick={() => setSubmitted(false)}
              >
                Edit My Details
              </button>

              <button
                className="secondary-button"
                onClick={() => {
                  setShowForm(false)
                  setSubmitted(false)
                }}
              >
                Back to Home
              </button>
            </div>
          ) : (
            <form className="portfolio-form" onSubmit={handleSubmit}>
              <h3>Personal Information</h3>

              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="Enter your full name"
                required
              />

              <label>Professional Title *</label>
              <input
                type="text"
                name="title"
                value={formData.title}
                onChange={handleChange}
                placeholder="Example: Cyber Security Student"
                required
              />

              <label>Email Address *</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                required
              />

              <label>About Me *</label>
              <textarea
                name="about"
                value={formData.about}
                onChange={handleChange}
                placeholder="Write something about yourself..."
                rows="4"
                required
              />

              <h3>Education</h3>

              <label>Education Details *</label>
              <textarea
                name="education"
                value={formData.education}
                onChange={handleChange}
                placeholder="Enter your degree, college and graduation year"
                rows="3"
                required
              />

              <h3>Skills and Projects</h3>

              <label>Technical Skills *</label>
              <input
                type="text"
                name="skills"
                value={formData.skills}
                onChange={handleChange}
                placeholder="Java, Python, HTML, CSS..."
                required
              />

              <label>Projects *</label>
              <textarea
                name="project"
                value={formData.project}
                onChange={handleChange}
                placeholder="Describe your projects..."
                rows="4"
                required
              />

              <h3>Experience</h3>

              <label>Internship / Experience</label>
              <textarea
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="Enter your internship or experience"
                rows="3"
              />

              <button
                className="primary-button submit-button"
                type="submit"
              >
                Submit Portfolio Details →
              </button>
            </form>
          )}
        </div>
      </div>
    )
  }

  // Homepage
  return (
    <div className="app">
      <nav className="navbar">
        <a className="logo" href="#home">
          <span className="logo-icon">P</span>
          Portify<span className="logo-dot">.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#templates">Templates</a>
          <a href="#features">Features</a>
        </div>

        <button
          className="nav-button"
          onClick={() => setShowForm(true)}
        >
          Get Started →
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="announcement">
              ✨ YOUR CAREER, YOUR STORY
            </div>

            <h1>
              Build your dream portfolio.
              <span> Let AI do the magic.</span>
            </h1>

            <p>
              Create a stunning professional portfolio in minutes.
              Choose beautiful templates, showcase your skills and
              let AI help tell your story.
            </p>

            <div className="hero-actions">
              <button
                className="primary-button"
                onClick={() => setShowForm(true)}
              >
                Create My Portfolio →
              </button>

              <a href="#features" className="secondary-button">
                Explore Features
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <strong>Easy</strong>
                <small>To customize</small>
              </div>
              <div>
                <strong>AI</strong>
                <small>Content assistant</small>
              </div>
              <div>
                <strong>Free</strong>
                <small>To get started</small>
              </div>
            </div>
          </div>

          <div className="hero-visual">
            <div className="preview-card">
              <div className="preview-top">
                <span>● ● ●</span>
                <span>LIVE PREVIEW</span>
              </div>

              <div className="preview-body">
                <div className="avatar">👩🏻‍💻</div>
                <span className="preview-label">HELLO, I'M</span>
                <h2>Your Name</h2>
                <h3>Creative Developer</h3>
                <p>
                  Turning ideas into beautiful digital experiences.
                </p>

                <div className="preview-skills">
                  <span>React</span>
                  <span>JavaScript</span>
                  <span>UI Design</span>
                </div>

                <div className="preview-project">
                  <div className="project-icon">✦</div>
                  <div>
                    <strong>My Latest Project</strong>
                    <small>Explore my creative work →</small>
                  </div>
                </div>
              </div>
            </div>

            <div className="floating-badge">✨ AI Powered</div>
            <div className="floating-star">✳</div>
          </div>
        </section>

        <section className="templates-section" id="templates">
          <div className="section-heading">
            <span className="eyebrow">DESIGN YOUR FUTURE</span>
            <h2>Choose your perfect template</h2>
            <p>Start with a design that matches your personality.</p>
          </div>

          <div className="template-grid">
            {templates.map((template) => (
              <article className="template-card" key={template.name}>
                <div className={`template-preview ${template.color}`}>
                  <div className={`mini-site ${template.style}`}>
                    <div className="mini-nav">
                      <strong>MY PORTFOLIO</strong>
                      <span>ABOUT &nbsp; WORK &nbsp; CONTACT</span>
                    </div>

                    <div className="mini-content">
                      <span>HELLO, I'M</span>
                      <h3>Your Name</h3>
                      <p>Creative Professional</p>
                      <div className="mini-lines">
                        <i></i>
                        <i></i>
                        <i></i>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="template-info">
                  <span className="template-category">
                    {template.category}
                  </span>

                  <h3>{template.name}</h3>
                  <p>{template.description}</p>

                  <button onClick={() => setShowForm(true)}>
                    Use This Template →
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="features-section" id="features">
          <div className="section-heading">
            <span className="eyebrow">WHY PORTIFY?</span>
            <h2>Everything you need in one place</h2>
          </div>

          <div className="features-grid">
            <div className="feature-card">
              <span>🤖</span>
              <h3>AI Content Assistant</h3>
              <p>
                Get help writing professional summaries and project descriptions.
              </p>
            </div>

            <div className="feature-card">
              <span>🎨</span>
              <h3>Beautiful Templates</h3>
              <p>
                Choose designs that make your professional profile stand out.
              </p>
            </div>

            <div className="feature-card">
              <span>📱</span>
              <h3>Responsive Design</h3>
              <p>
                Your portfolio will look great on mobile, tablet and desktop.
              </p>
            </div>
          </div>
        </section>

        <footer>
          <a className="logo" href="#home">
            <span className="logo-icon">P</span>
            Portify.
          </a>

          <p>Build your story. Share your talent. ✨</p>
          <small>© 2026 Portify. All rights reserved.</small>
        </footer>
      </main>
    </div>
  )
}

export default App
