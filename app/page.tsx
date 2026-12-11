
import Image from "next/image";
import { FileText } from "lucide-react";
import HeroScene from "./scene";

const LINKEDIN_URL =
  "https://www.linkedin.com/in/abdul-rahman-7a6498284/";

const GITHUB_URL = "https://github.com/arabdul-maker";

const projects = [
  {
    number: "01",
    title: "ShopKart Sales Prediction",
    category: "MACHINE LEARNING",
    description:
      "Built a machine learning application that classifies sales orders into high-profit and low-profit categories. Prepared the data through preprocessing, exploratory analysis and feature engineering, then integrated a Scikit-learn classification workflow into Streamlit.",
    stack: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Streamlit",
      "Matplotlib",
      "Seaborn",
      "Joblib",
    ],
    icon: "↗",
    github: "https://github.com/arabdul-maker/ShopKart-Sales-Prediction",
    demo: "https://shopkart-sales-prediction.streamlit.app/",
  },
  {
    number: "02",
    title: "Student Fee Management",
    category: "PYTHON APPLICATION",
    description:
      "Developed an application to organize student information and manage fee records and related workflows, with a focus on simplifying record handling.",
    stack: [
      "Python",
      "Streamlit",
      "Pandas",
      "OpenPyXL",
      "LangChain",
      "Hugging Face",
      "Python-dotenv",
    ],
    icon: "▤",
    github: "https://github.com/arabdul-maker/student-fee-management",
    demo: "https://student-fee-management.streamlit.app/",
  },
  {
    number: "03",
    title: "Therapy Website Clone",
    category: "FRONTEND DEVELOPMENT",
    description:
      "Developed a therapy-focused website interface with structured page layouts and reusable frontend components, focusing on layout consistency, usability and responsive presentation.",
    stack: [
      "Next.js",
      "React.js",
      "TypeScript",
      "Tailwind CSS",
      "HTML5",
      "CSS3",
      "JavaScript",
    ],
    icon: "✳",
    github: "https://github.com/arabdul-maker/therapy-clone",
    demo: "https://therapy-clone-six.vercel.app/",
  },
];

const skillGroups = [
  {
    title: "Programming",
    items: ["Python", "JavaScript", "TypeScript", "SQL", "HTML5", "CSS3"],
  },
  {
    title: "Backend & APIs",
    items: [
      "Django",
      "Django REST Framework",
      "FastAPI",
      "RESTful API Development",
      "HTTP Methods",
      "JSON",
      "API Integration",
      "CRUD Operations",
    ],
  },
  {
    title: "Frameworks & Libraries",
    items: [
      "React.js",
      "Next.js",
      "Streamlit",
      "NumPy",
      "Pandas",
      "Matplotlib",
      "Seaborn",
      "Scikit-learn",
      "Joblib",
      "LangChain",
      "Hugging Face",
      "OpenPyXL",
    ],
  },
  {
    title: "Databases",
    items: [
      "SQL",
      "Relational Database Concepts",
      "Database Design",
      "CRUD Operations",
      "Excel Data Handling",
    ],
  },
  {
    title: "Tools & Platforms",
    items: [
      "Git",
      "GitHub",
      "VS Code",
      "Jupyter Notebook",
      "Postman",
      "Vercel",
      "Hugging Face Hub",
      "Streamlit Community Cloud",
      "pip",
      "npm",
      "Python Virtual Environments",
    ],
  },
];

function SectionTitle({
  eyebrow,
  title,
  highlight,
  description,
}: {
  eyebrow: string;
  title: string;
  highlight: string;
  description?: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h2>
        {title}
        <br />
        <span className="gradient-text">{highlight}</span>
      </h2>
      {description && <p className="section-intro">{description}</p>}
    </div>
  );
}

export default function Home() {
  return (
    <main>
      <div className="ambient ambient-one" aria-hidden="true" />
      <div className="ambient ambient-two" aria-hidden="true" />

      {/* HEADER */}
      <header className="site-header">
        <a className="brand" href="#home">
          <span className="brand-mark">AR</span>
          <span>
            Abdul <span className="brand-light">Rahman</span>
          </span>
        </a>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </nav>

        <a
          className="header-cta"
          href="/Abdul%20Rahman%20Resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FileText size={15} />
          Resume ↗
        </a>
      </header>

      {/* HERO */}
      <section className="hero section-shell" id="home">
        <div className="hero-copy">
          <div className="availability">
            <span className="status-dot" />
            PYTHON DEVELOPER · CSE STUDENT
          </div>

          <p className="eyebrow">HELLO, I&apos;M</p>

          <h1>
            Abdul
            <br />
            <span className="gradient-text">Rahman.</span>
          </h1>

          <h2>
            Python Developer
            <br />
            <span className="muted-heading">
              Backend Development · Full-Stack Projects · Machine Learning
            </span>
          </h2>

          <p className="hero-description">
            I&apos;m a Computer Science Engineering student focused on Python,
            backend and full-stack application development. I enjoy turning
            what I learn into practical projects and building useful software.
          </p>

          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              View my projects ↗
            </a>

            <a
              className="button button-secondary"
              href="/Abdul%20Rahman%20Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FileText size={16} />
              View resume
            </a>
          </div>

          <div className="hero-socials">
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a href="mailto:arabdul544@gmail.com">Email ↗</a>
          </div>
        </div>

        <div className="hero-visual">
          <HeroScene />

          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="hero-card">
            <div className="card-topline">
              <span className="window-dots">
                <i />
                <i />
                <i />
              </span>
              <span className="card-label">PROFILE</span>
            </div>

            <div className="avatar-wrap">
              <div className="avatar-glow" />

              <Image
                src="/profile.png"
                alt="Abdul Rahman"
                fill
                priority
                sizes="(max-width: 800px) 80vw, 440px"
                className="profile-photo"
              />

              <span className="avatar-status" />
            </div>

            <p className="profile-kicker">
              PYTHON · BACKEND · FULL-STACK
            </p>

            <h3>Learning by building.</h3>

            <p className="profile-description">
              Practical projects, steady learning and a focus on useful
              software.
            </p>

            <div className="profile-divider" />

            <div className="profile-stats">
              <div>
                <strong>B.Tech CSE</strong>
                <span>2023 – 2027</span>
              </div>

              <div>
                <strong>Python</strong>
                <span>CORE FOCUS</span>
              </div>
            </div>
          </div>

          {/* ORIGINAL TECHNOLOGY LOGOS */}
          <div className="float-chip chip-python">
            <img
              src="https://cdn.simpleicons.org/python/3776AB"
              alt="Python logo"
            />
            <span>Python</span>
          </div>

          <div className="float-chip chip-ai">
            <img
              src="https://cdn.simpleicons.org/django/092E20"
              alt="Django logo"
            />
            <span>Django</span>
          </div>

          <div className="float-chip chip-api">
            <img
              src="https://cdn.simpleicons.org/fastapi/009688"
              alt="FastAPI logo"
            />
            <span>FastAPI</span>
          </div>

          <div className="float-chip chip-react">
            <img
              src="https://cdn.simpleicons.org/react/61DAFB"
              alt="React logo"
            />
            <span>React</span>
          </div>

          <div className="hero-index">01 / PORTFOLIO</div>
        </div>

        <a className="scroll-cue" href="#about">
          <span className="scroll-line" />
          SCROLL TO EXPLORE
        </a>
      </section>

      {/* ABOUT */}
      <section className="section-shell section-block" id="about">
        <SectionTitle
          eyebrow="01 — ABOUT ME"
          title="A developer in"
          highlight="the making."
        />

        <div className="about-grid">
          <div className="about-copy">
            <p className="large-copy">
              I&apos;m a Computer Science Engineering student and Python
              developer focused on backend and full-stack application
              development.
            </p>

            <p>
              I have worked on practical projects using Python, Streamlit,
              machine learning libraries and modern frontend technologies.
              I&apos;m interested in maintainable web applications, databases
              and reliable backend services.
            </p>

            <p>
              I&apos;m also building my understanding of machine learning,
              generative AI and secure software engineering.
            </p>

            <a className="text-link" href="#experience">
              See my experience →
            </a>
          </div>

          <div className="focus-card">
            <div className="mini-card-heading">
              <span className="mini-card-icon">✳</span>

              <div>
                <p className="eyebrow">AREAS OF INTEREST</p>
                <h3>What I work on</h3>
              </div>
            </div>

            <ul className="focus-list">
              {[
                "Python programming",
                "Backend application development",
                "REST APIs and CRUD workflows",
                "SQL and database concepts",
                "Full-stack projects",
                "Machine learning applications",
              ].map((item) => (
                <li key={item}>
                  <span className="check-mark">✓</span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="learning-note">
              <span className="status-dot" />

              <span>
                <strong>Next learning focus</strong>
                <small>
                  PostgreSQL, automated testing, Redis, Docker and deployment
                </small>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="section-shell section-block" id="skills">
        <SectionTitle
          eyebrow="02 — TECHNICAL SKILLS"
          title="My current"
          highlight="toolkit."
          description="Technologies and tools listed in my resume. My experience varies by tool and continues to grow through practice and projects."
        />

        <div className="skills-grid skills-groups">
          {skillGroups.map((group) => (
            <article className="skill-card skill-group-card" key={group.title}>
              <div>
                <p className="eyebrow">{group.title}</p>

                <div className="tag-list">
                  {group.items.map((item) => (
                    <span className="tag" key={item}>
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="about-grid soft-skills-row">
          <div className="focus-card">
            <p className="eyebrow">SOFT SKILLS</p>

            <div className="tag-list">
              {[
                "Problem solving",
                "Analytical thinking",
                "Critical thinking",
                "Communication",
                "Teamwork",
                "Adaptability",
                "Time management",
                "Self-learning",
                "Attention to detail",
              ].map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>

          <div className="focus-card">
            <p className="eyebrow">LANGUAGES</p>

            <div className="tag-list">
              {["Hindi", "English", "German"].map((item) => (
                <span className="tag" key={item}>
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="section-shell section-block" id="projects">
        <div className="section-heading projects-heading">
          <div>
            <p className="eyebrow">03 — SELECTED WORK</p>

            <h2>
              Projects I&apos;ve
              <br />
              <span className="gradient-text">worked on.</span>
            </h2>
          </div>

          <a
            className="text-link"
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            All repositories ↗
          </a>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.number}>
              <div className="project-card-top">
                <span className="project-number">{project.number}</span>
                <span className="project-symbol">{project.icon}</span>
              </div>

              <p className="project-category">{project.category}</p>

              <h3>{project.title}</h3>

              <p className="project-description">{project.description}</p>

              <div className="tag-list">
                {project.stack.map((technology) => (
                  <span className="tag" key={technology}>
                    {technology}
                  </span>
                ))}
              </div>

              <div className="project-actions">
                {project.github ? (
                  <a
                    className="project-link"
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View code ↗
                  </a>
                ) : (
                  <span className="project-link project-link-disabled">
                    Code link unavailable
                  </span>
                )}

                {project.demo ? (
                  <a
                    className="project-link project-link-demo"
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live project ↗
                  </a>
                ) : (
                  <span className="project-link project-link-disabled">
                    Live demo unavailable
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section className="section-shell section-block" id="experience">
        <SectionTitle
          eyebrow="04 — EXPERIENCE"
          title="Learning through"
          highlight="hands-on work."
        />

        <div className="roadmap-list">
          <article className="roadmap-item">
            <div className="roadmap-number">01</div>

            <div className="roadmap-content">
              <h3>
                Machine Learning Using Python — Internship Training
              </h3>

              <p>
                <strong>Learnovate Enterprises</strong> · May 2026 – June 2026
              </p>

              <p>
                Completed practical training in data preprocessing, data
                analysis, model development and predictive analytics. Applied
                Python through hands-on exercises and technical assignments,
                and practised machine learning workflows.
              </p>

              <div className="tag-list">
                {[
                  "Python",
                  "NumPy",
                  "Pandas",
                  "Matplotlib",
                  "Scikit-learn",
                  "Machine Learning",
                ].map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            <span className="roadmap-indicator">↗</span>
          </article>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="section-shell section-block" id="education">
        <SectionTitle
          eyebrow="05 — EDUCATION"
          title="Building my"
          highlight="foundation."
        />

        <div className="roadmap-list">
          <article className="roadmap-item">
            <div className="roadmap-number">01</div>

            <div className="roadmap-content">
              <h3>
                Babu Banarasi Das Northern India Institute of Technology
              </h3>

              <p>Lucknow, Uttar Pradesh, India · 2023 – 2027</p>

              <p>
                <strong>
                  Bachelor of Technology (B.Tech), Computer Science and
                  Engineering
                </strong>
              </p>

              <div className="tag-list">
                <span className="tag">CGPA: 7.5 / 10</span>
                <span className="tag">Computer Science</span>
              </div>
            </div>

            <span className="roadmap-indicator">↗</span>
          </article>
        </div>
      </section>

      {/* CONTACT */}
      <section
        className="section-shell section-block contact-section"
        id="contact"
      >
        <div className="contact-panel">
          <div className="contact-orb" aria-hidden="true" />

          <p className="eyebrow">06 — CONTACT</p>

          <h2>
            Let&apos;s connect
            <br />
            <span className="gradient-text">and keep learning.</span>
          </h2>

          <p className="contact-description">
            I&apos;m interested in connecting with developers, learning from
            real-world projects and exploring opportunities to grow as a
            software developer.
          </p>

          <div className="contact-actions">
            <a
              className="button button-primary"
              href="mailto:arabdul544@gmail.com"
            >
              Email me ↗
            </a>

            <a
              className="button button-secondary"
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn ↗
            </a>

            <a
              className="button button-secondary"
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub ↗
            </a>
          </div>

          <div className="contact-bottom">
            <a href="tel:+916392623637">+91 63926 23637</a>

            <span className="contact-location">
              <span className="status-dot" />
              Lucknow, India
            </span>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">AR</span>
          <span>
            Abdul <span className="brand-light">Rahman</span>
          </span>
        </a>

        <p>Built with curiosity, code and consistency.</p>

        <div className="footer-socials">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abdul Rahman on LinkedIn"
          >
            LinkedIn ↗
          </a>

          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Abdul Rahman on GitHub"
          >
            GitHub ↗
          </a>
        </div>

        <a href="#home" className="back-to-top">
          Back to top ↑
        </a>

        <span className="copyright">© 2026 Abdul Rahman</span>
      </footer>
    </main>
  );
}
