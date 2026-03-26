import './Home.css'

function Home() {
  return (
    <div className="home">
      {/* Hero Section */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <h1>Welcome to My Portfolio</h1>
          <p>Full Stack Developer | Creative Problem Solver</p>
          <p className="hero-description">
            Scroll down to explore my projects and learn more about me
          </p>
          <button className="cta-button">Get In Touch</button>
        </div>
      </section>

      {/* Projects Preview Section */}
      <section id="projects" className="preview-section projects-section">
        <div className="section-content">
          <h2>Featured Projects</h2>
          <p className="section-subtitle">Here are some of my recent works</p>
          
          <div className="projects-grid">
            <div className="project-card">
              <div className="project-placeholder">Project 1</div>
              <h3>Project Title</h3>
              <p>A brief description of this project and the technologies used.</p>
              <a href="#projects" className="project-link">View Project →</a>
            </div>

            <div className="project-card">
              <div className="project-placeholder">Project 2</div>
              <h3>Project Title</h3>
              <p>A brief description of this project and the technologies used.</p>
              <a href="#projects" className="project-link">View Project →</a>
            </div>

            <div className="project-card">
              <div className="project-placeholder">Project 3</div>
              <h3>Project Title</h3>
              <p>A brief description of this project and the technologies used.</p>
              <a href="#projects" className="project-link">View Project →</a>
            </div>
          </div>

          <a href="#projects" className="view-all">View All Projects →</a>
        </div>
      </section>

      {/* About Me Preview Section */}
      <section id="about" className="preview-section about-section">
        <div className="section-content">
          <h2>About Me</h2>
          <p className="section-subtitle">Get to know me better</p>

          <div className="about-content">
            <div className="about-text">
              <p>
                I'm a passionate developer with a love for creating beautiful and functional web applications. 
                With a strong foundation in front-end and back-end technologies, I strive to build solutions 
                that make a real impact.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to open source projects, 
                or enjoying outdoor activities.
              </p>
              <div className="skills-preview">
                <h4>Skills</h4>
                <div className="skills-list">
                  <span className="skill-tag">React</span>
                  <span className="skill-tag">JavaScript</span>
                  <span className="skill-tag">CSS</span>
                  <span className="skill-tag">Node.js</span>
                  <span className="skill-tag">More...</span>
                </div>
              </div>
            </div>
          </div>

          <a href="#about" className="view-all">Learn More About Me →</a>
        </div>
      </section>
    </div>
  )
}

export default Home
