
import { Canvas } from '@react-three/fiber'
import { Suspense, useState } from 'react'

import Earth from './components/Earth'
import './App.css'

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMobileMenu = () => setMenuOpen(false)

  return (
    <main className="portfolio">

      {/* 3D EARTH BACKGROUND */}
      <div className="earth-background">

        <Canvas
          camera={{ position: [0, 0, 7], fov: 45 }}
          dpr={1}
          gl={{
            antialias: false,
            alpha: true,
            powerPreference: 'high-performance',
            stencil: false,
            depth: true
          }}
        >
          <Suspense fallback={null}>
            <Earth />
          </Suspense>
        </Canvas>

      </div>

      {/* NAVIGATION */}
      <nav className="navbar">
        <a href="#home" className="logo" onClick={closeMobileMenu}>
          SALISH<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="nav-actions">
          <a href="#contact" className="nav-button" onClick={closeMobileMenu}>
            Let's Connect ↗
          </a>

          <button
            className={`mobile-menu-toggle ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>

        <div
          id="mobile-navigation"
          className={`mobile-menu ${menuOpen ? 'open' : ''}`}
          aria-hidden={!menuOpen}
        >
          <a href="#home" onClick={closeMobileMenu}>Home</a>
          <a href="#about" onClick={closeMobileMenu}>About</a>
          <a href="#projects" onClick={closeMobileMenu}>Projects</a>
          <a href="#skills" onClick={closeMobileMenu}>Skills</a>
          <a href="#education" onClick={closeMobileMenu}>Education</a>
          <a href="#contact" onClick={closeMobileMenu}>Contact</a>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section className="hero" id="home">
        <div className="hero-content">

          <div className="availability">
            <span className="status-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </div>

          <p className="eyebrow">
            ✦ WELCOME TO MY DIGITAL UNIVERSE
          </p>

          <h1>
            SALISH
            <span>BEYOND THE ORDINARY.</span>
          </h1>

          <p className="hero-description">
            Computer Science Graduate | Full-Stack Developer
            <br />
            Exploring the future through technology, creativity
            and continuous learning.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore My Universe ↗
            </a>

            <a href="#about" className="secondary-button">
              Discover My Journey
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/salishkumar0"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/salish-kumar-747a9444b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>

        </div>

        <div className="hero-bottom">
          <span>BASED IN INDIA</span>
          <span>DESIGNING · DEVELOPING · EXPLORING</span>
          <a href="#about">SCROLL TO EXPLORE ↓</a>
        </div>
      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="about-heading">
          <p className="eyebrow">✦ GET TO KNOW ME</p>

          <h2>
            BEHIND THE
            <span> DEVELOPER.</span>
          </h2>

          <p>
            A little introduction to the person behind the code.
          </p>
        </div>

        <div className="about-content">

          <div className="about-image-wrapper">
            <div className="about-image-glow"></div>

            <img
              src="/images/profile.webp"
              alt="Salish Kumar - Computer Science Graduate"
              className="about-profile-image"
            />

            <div className="photo-caption">
              <span>✦</span>
              SALISH KUMAR
            </div>
          </div>

          <div className="about-info">

            <p className="about-small-heading">
              HELLO, I'M SALISH 👋
            </p>

            <h3>
              Building ideas into
              <span> digital experiences.</span>
            </h3>

            <p className="about-description">
              I'm a Computer Science Engineering graduate with
              an interest in building modern web applications
              and solving real-world problems through technology.
            </p>

            <p className="about-description">
              My development background includes the MERN Stack,
              JavaScript, PHP and database technologies. I enjoy
              learning new tools, experimenting with ideas and
              improving my development skills through practical
              projects.
            </p>

            <p className="about-description">
              Currently, I'm exploring Cloud Computing, Networking
              and DevOps as part of my next learning journey.
            </p>

            <div className="about-tags">
              <span>Computer Science</span>
              <span>MERN Stack</span>
              <span>Web Development</span>
              <span>Cloud Learning</span>
            </div>

          </div>
        </div>
      </section>

      {/* CINEMATIC PROJECT UNIVERSE */}
      <section className="cinematic-projects" id="projects">

        <div className="cinematic-intro">
          <p className="eyebrow">✦ SELECTED CREATIONS</p>

          <h2>
            WORLDS BUILT
            <span> THROUGH CODE.</span>
          </h2>

          <p>
            Six projects. Six different journeys.
            One universe of creativity.
          </p>

          <span className="cinematic-scroll">
            SCROLL TO EXPLORE ↓
          </span>
        </div>

        {/* PROJECT 01 — PHONEMART */}
        <article className="project-scene project-scene-01">

          <div className="scene-visual">
            <img
              src="/images/phonemart.webp"
              alt="PhoneMart MERN stack e-commerce website"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">01</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE DIGITAL MARKETPLACE · 01
            </p>

            <h3>
              PhoneMart<span>.</span>
            </h3>

            <p className="scene-description">
              A smartphone e-commerce web application built
              using the MERN Stack. Explore products, manage
              shopping carts and experience user authentication
              and payment functionality.
            </p>

            <div className="scene-tech">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
              <span>Bootstrap</span>
            </div>

            <p className="scene-counter">
              01 / 06 — E-COMMERCE
            </p>
          </div>

        </article>

        {/* PROJECT 02 — UNIVERSITY WEBSITE */}
        <article className="project-scene project-scene-02">

          <div className="scene-visual">
            <img
              src="/images/university-website.webp"
              alt="University Website project"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">02</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE KNOWLEDGE WORLD · 02
            </p>

            <h3>
              University Website<span>.</span>
            </h3>

            <p className="scene-description">
              A university website developed as a practical
              web development project using PHP. This project
              helped me gain hands-on experience in building
              web pages and working with server-side development.
            </p>

            <div className="scene-tech">
              <span>PHP</span>
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>MySQL</span>
            </div>

            <p className="scene-counter">
              02 / 06 — UNIVERSITY WEBSITE
            </p>
          </div>

        </article>

        {/* PROJECT 03 — UNIVERSITY RESOURCE MANAGEMENT */}
        <article className="project-scene project-scene-03">

          <div className="scene-visual">
            <img
              src="/images/university-resource.webp"
              alt="University Resource Management System"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">03</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE DATA UNIVERSE · 03
            </p>

            <h3>
              Resource Management<span>.</span>
            </h3>

            <p className="scene-description">
              A university resource management web application
              developed using the MERN Stack. This project
              demonstrates my practical experience in building
              full-stack web applications and managing data
              through MongoDB.
            </p>

            <div className="scene-tech">
              <span>React.js</span>
              <span>Node.js</span>
              <span>Express.js</span>
              <span>MongoDB</span>
            </div>

            <p className="scene-counter">
              03 / 06 — MANAGEMENT SYSTEM
            </p>
          </div>

        </article>

        {/* PROJECT 04 — EXPENSE TRACKER */}
        <article className="project-scene project-scene-04">

          <div className="scene-visual">
            <img
              src="/images/expense-tracker.webp"
              alt="Expense Tracker React application"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">04</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE FINANCE ZONE · 04
            </p>

            <h3>
              Expense Tracker<span>.</span>
            </h3>

            <p className="scene-description">
              A personal expense tracking application built
              using React.js and Vite. Manage income, monitor
              expenses and organize financial activity through
              an interactive interface.
            </p>

            <div className="scene-tech">
              <span>React.js</span>
              <span>JavaScript</span>
              <span>CSS</span>
              <span>Vite</span>
            </div>

            <div className="scene-links">
              <a
                href="https://expense-tracker-s687.netlify.app/"
                target="_blank"
                rel="noreferrer"
              >
                LIVE EXPERIENCE ↗
              </a>

              <a
                href="https://github.com/salishkumar0/expense-tracker"
                target="_blank"
                rel="noreferrer"
              >
                SOURCE CODE ↗
              </a>
            </div>

            <p className="scene-counter">
              04 / 06 — FINANCE TRACKER
            </p>
          </div>

        </article>

        {/* PROJECT 05 — WEATHER APP */}
        <article className="project-scene project-scene-05">

          <div className="scene-visual">
            <img
              src="/images/weather-app.webp"
              alt="Weather App JavaScript project"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">05</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE ATMOSPHERE · 05
            </p>

            <h3>
              Weather App<span>.</span>
            </h3>

            <p className="scene-description">
              A weather application developed using JavaScript
              and weather API integration. This project provides
              practical experience in working with APIs and
              displaying dynamic weather information.
            </p>

            <div className="scene-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
              <span>Weather API</span>
            </div>

            <div className="scene-links">
              <a
                href="https://github.com/salishkumar0/weather-app"
                target="_blank"
                rel="noreferrer"
              >
                SOURCE CODE ↗
              </a>
            </div>

            <p className="scene-counter">
              05 / 06 — WEATHER APPLICATION
            </p>
          </div>

        </article>

        {/* PROJECT 06 — TO-DO LIST */}
        <article className="project-scene project-scene-06">

          <div className="scene-visual">
            <img
              src="/images/todo-list.webp"
              alt="To-Do List application project"
            />

            <div className="scene-visual-overlay"></div>

            <span className="scene-watermark">06</span>
          </div>

          <div className="scene-content">
            <p className="scene-kicker">
              THE PRODUCTIVITY SPACE · 06
            </p>

            <h3>
              To-Do List<span>.</span>
            </h3>

            <p className="scene-description">
              A task management application designed to help
              users organize their daily activities, keep track
              of tasks and manage their work through a simple
              and interactive interface.
            </p>

            <div className="scene-tech">
              <span>HTML</span>
              <span>CSS</span>
              <span>JavaScript</span>
            </div>

            <p className="scene-counter">
              06 / 06 — TASK MANAGEMENT
            </p>
          </div>

        </article>

        <div className="cinematic-ending">
          <p>THE UNIVERSE IS STILL EXPANDING.</p>
          <span>MORE CREATIONS COMING SOON ✦</span>
        </div>

      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">

        <div className="skills-heading">
          <p className="eyebrow">✦ MY TECH UNIVERSE</p>

          <h2>
            TOOLS OF
            <span> MY CREATION.</span>
          </h2>

          <p>
            Technologies and tools I use to turn ideas
            into meaningful digital experiences.
          </p>
        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <span className="skill-icon">🌐</span>
            <h3>Frontend Development</h3>

            <div className="skill-tags">
              <span>HTML5</span>
              <span>CSS3</span>
              <span>JavaScript</span>
              <span>React.js</span>
              <span>Bootstrap</span>
            </div>
          </div>

          <div className="skill-card">
            <span className="skill-icon">⚙️</span>
            <h3>Backend Development</h3>

            <div className="skill-tags">
              <span>Node.js</span>
              <span>Express.js</span>
              <span>PHP</span>
              <span>REST APIs</span>
            </div>
          </div>

          <div className="skill-card">
            <span className="skill-icon">🗄️</span>
            <h3>Database Technologies</h3>

            <div className="skill-tags">
              <span>MongoDB</span>
              <span>MySQL</span>
            </div>
          </div>

          <div className="skill-card">
            <span className="skill-icon">🛠️</span>
            <h3>Tools & Platforms</h3>

            <div className="skill-tags">
              <span>Git</span>
              <span>GitHub</span>
              <span>VS Code</span>
              <span>Postman</span>
              <span>MS Office</span>
            </div>
          </div>

          <div className="skill-card learning-card">
            <span className="skill-icon">☁️</span>
            <h3>Currently Exploring</h3>

            <div className="skill-tags">
              <span>Cloud Computing</span>
              <span>AWS</span>
              <span>Networking</span>
              <span>DevOps</span>
            </div>

            <p>Learning and building practical knowledge.</p>
          </div>

        </div>

      </section>

      {/* EDUCATION & CERTIFICATIONS SECTION */}
      <section className="education-section" id="education">

        <div className="education-heading">
          <p className="eyebrow">✦ MY LEARNING JOURNEY</p>

          <h2>
            KNOWLEDGE IS
            <span> MY FOUNDATION.</span>
          </h2>

          <p>
            My academic background and continuous learning
            journey in technology.
          </p>
        </div>

        <div className="education-content">

          <div className="education-card">

            <span className="education-icon">🎓</span>

            <p className="education-label">
              ACADEMIC EDUCATION
            </p>

            <h3>Bachelor of Technology</h3>

            <h4>Computer Science Engineering</h4>

            <p className="education-institute">
              DAV University, Jalandhar
            </p>

            <div className="education-meta">
              <span>2022 – 2026</span>
              <span>Graduated</span>
            </div>

          </div>

          <div className="education-card certifications-card">

            <span className="education-icon">🏆</span>

            <p className="education-label">
              CERTIFICATIONS & LEARNING
            </p>

            <h3>Continuous Learning</h3>

            <p className="education-description">
              Exploring new technologies and strengthening
              my technical knowledge through professional
              learning programs and online certifications.
            </p>

            <div className="education-cert-list">

              <div className="cert-item">
                <span>✦</span>
                <p>Machine Learning</p>
              </div>

              <div className="cert-item">
                <span>✦</span>
                <p>Artificial Intelligence</p>
              </div>

              <div className="cert-item">
                <span>✦</span>
                <p>Computer Networking</p>
              </div>

              <div className="cert-item">
                <span>✦</span>
                <p>Professional Writing</p>
              </div>

            </div>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        <div className="contact-heading">
          <p className="eyebrow">✦ HAVE A PROJECT IN MIND?</p>

          <h2>
            LET'S CREATE
            <span> SOMETHING AMAZING.</span>
          </h2>

          <p>
            Open to opportunities, collaborations and
            meaningful conversations. Let's connect!
          </p>
        </div>

        <div className="contact-card">

          <div className="contact-card-content">

            <span className="contact-icon">✉️</span>

            <p className="contact-label">
              GET IN TOUCH
            </p>

            <h3>Have an opportunity?</h3>

            <p className="contact-description">
              Whether it's a development opportunity,
              collaboration or just a conversation about
              technology, I'd love to hear from you.
            </p>

            <a
              href="https://mail.google.com/mail/?view=cm&fs=1&to=your-salishkumar331@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="contact-email-button"
            >
              Send Me an Email ↗
            </a>

          </div>

          <div className="contact-socials">

            <a
              href="https://github.com/salishkumar0"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/salish-kumar-747a9444b/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>

          </div>

        </div>

        <footer className="portfolio-footer">

          <a href="#home" className="footer-logo">
            SALISH<span>.</span>
          </a>

          <p>
            Designed & Developed with passion by Salish Kumar.
          </p>

          <a href="#home">
            BACK TO TOP ↑
          </a>

        </footer>

      </section>

    </main>
  )
}

export default App
