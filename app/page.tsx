
import Image from "next/image";
import Link from "next/link";

const projects = [
  {
    number: "01",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Satellite AI — Cloud Removal",
    description:
      "A satellite image-processing system that detects cloud-covered regions, generates cloud masks and reconstructs affected areas. Includes a FastAPI backend.",
    tags: ["Python", "OpenCV", "NumPy", "Rasterio", "FastAPI"],
    featured: true,
    href: "/projects/satellite-ai",
  },
  {
    number: "02",
    category: "DATA ANALYTICS",
    title: "Berlin Air Quality Analysis",
    description:
      "Analysis of Berlin air-quality measurements through data collection, cleaning, integration, exploratory analysis and hypothesis testing.",
    tags: ["Python", "Pandas", "EDA", "Statistics"],
    github: "https://github.com/saleekali/DA120A_Berlin_Air_Quality_Analysis",
  },
  {
    number: "03",
    category: "DATA ANALYTICS",
    title: "GoRide & QuickHop",
    description:
      "Ride-sharing data analysis focused on operational insights and SQL-based exploration.",
    tags: ["SQL", "Data Analysis"],
    github: "https://github.com/saleekali/GoRide-Ride-Sharing-Data-Analysis",
  },
  {
    number: "04",
    category: "DATABASE MANAGEMENT",
    title: "Retail Inventory Management",
    description:
      "A relational database solution designed to manage retail inventory and business data.",
    tags: ["PostgreSQL", "SQL", "Database Design"],
    github: "https://github.com/saleekali/Retail-Inventory-Management-PostgreSQL",
  },
  {
    number: "05",
    category: "CLOUD & DATA ENGINEERING",
    title: "AWS Clickstream Data Pipeline & Analytics",
    description:
      "An end-to-end clickstream analytics workflow for AnyCompany Café using EC2, Apache, CloudWatch Logs, Logs Insights, CloudWatch Dashboards and Amazon S3. Analyzed simulated website activity and geographic request patterns.",
    tags: ["AWS EC2", "Apache", "CloudWatch", "Logs Insights", "Amazon S3", "IAM"],
    github: "https://github.com/saleekali/aws-clickstream-data-analytics",
  },
  {
    number: "06",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "MEDI AI — Multi-Disease Prediction",
    description:
      "An AI project exploring multi-disease prediction with a drug recommendation component.",
    tags: ["Python", "Machine Learning", "AI"],
    github: "https://github.com/saleekali/multi-disease-prediction",
  },
  {
    number: "07",
    category: "COMPUTER VISION",
    title: "Traffic Signal Violation Detection",
    description:
      "A computer vision project exploring traffic signal violation detection using YOLOv3.",
    tags: ["Python", "YOLOv3", "Computer Vision"],
  },
  {
    number: "08",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Face Recognition Attendance",
    description:
      "An attendance management application using face recognition techniques.",
    tags: ["Python", "Face Recognition", "AI"],
  },
  {
    number: "09",
    category: "GENERATIVE AI",
    title: "Tata GenAI Data Analytics",
    description:
      "A project involving Generative AI and data analytics.",
    tags: ["Generative AI", "Data Analytics"],
    github: "https://github.com/saleekali/Tata-GenAI-Data-Analytics",
  },
];

const skillGroups = [
  {
    number: "01",
    title: "Programming & Data",
    description: "Working with data, code and databases.",
    skills: ["Python", "SQL", "Pandas", "NumPy", "PostgreSQL"],
  },
  {
    number: "02",
    title: "AI & Machine Learning",
    description: "Building intelligent and vision-based systems.",
    skills: ["Machine Learning", "Computer Vision", "YOLOv3", "OpenCV"],
  },
  {
    number: "03",
    title: "Data Science",
    description: "Turning raw data into meaningful insights.",
    skills: ["Data Cleaning", "EDA", "Statistics", "Data Integration"],
  },
  {
    number: "04",
    title: "Cloud & Development",
    description: "Developing and deploying practical solutions.",
    skills: ["AWS EC2", "AWS S3", "CloudWatch", "FastAPI", "Git", "GitHub"],
  },
];

const navigation = [
  ["About", "#about"],
  ["Experience", "#experience"],
  ["Projects", "#projects"],
  ["Skills", "#skills"],
  ["Education", "#education"],
  ["Contact", "#contact"],
];

export default function Home() {
  return (
    <main id="home" className="site-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />
      <div className="ambient ambient-three" />
      <div className="grid-overlay" />

      <header className="site-header">
        <nav className="nav-container">
          <Link href="#home" className="brand" aria-label="Saleek home">
            SALEEK<span>.</span>
          </Link>

          <div className="nav-links">
            {navigation.map(([label, href]) => (
              <Link href={href} key={label}>
                {label}
              </Link>
            ))}
          </div>

          <a className="nav-cta" href="mailto:saleekalig@gmail.com">
            LET&apos;S TALK <span>↗</span>
          </a>
        </nav>

        <div className="mobile-nav">
          {navigation.map(([label, href]) => (
            <Link href={href} key={label}>
              {label}
            </Link>
          ))}
        </div>
      </header>

      <section className="hero section-container">
        <div className="hero-content reveal">
          <div className="availability">
            <span className="status-dot" />
            M.SC. DATA SCIENCE <span className="availability-divider">/</span> GERMANY
          </div>

          <p className="eyebrow hero-eyebrow">HELLO, I&apos;M SALEEK ALI</p>

          <h1 className="hero-title">
            Building the
            <br />
            <span className="gradient-text">intelligent</span>
            <br />
            future<span className="title-dot">.</span>
          </h1>

          <h2 className="hero-role">
            AI/ML Engineer <span>·</span> Data Scientist
          </h2>

          <p className="hero-description">
            I build intelligent applications and data-driven solutions.
            My interests span machine learning, computer vision, data
            analytics and turning complex problems into practical technology.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="button-primary">
              Explore my work <span>↗</span>
            </a>
            <a href="mailto:saleekalig@gmail.com" className="button-secondary">
              Get in touch
            </a>
          </div>

          <div className="social-links">
            <a href="https://github.com/saleekali" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a href="mailto:saleekalig@gmail.com">Email ↗</a>
          </div>

          <div className="hero-scroll">
            <span className="scroll-line" />
            SCROLL TO EXPLORE
          </div>
        </div>

        <div className="hero-visual reveal reveal-delay">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />
          <div className="profile-glow" />

          <div className="profile-card">
            <div className="profile-card-top">
              <span>PROFILE / 001</span>
              <span className="profile-indicator">● ONLINE</span>
            </div>

            <div className="profile-image-wrap">
              <Image
                src="/images/profile.jpg"
                alt="Saleek Ali Vallikkad"
                width={780}
                height={975}
                priority
                className="profile-image"
              />
            </div>

            <div className="profile-card-bottom">
              <div>
                <h3>Saleek Ali Vallikkad</h3>
                <p>AI · DATA · TECHNOLOGY</p>
              </div>
              <span className="profile-arrow">↗</span>
            </div>
          </div>

          <div className="floating-label floating-label-top">
            <span className="floating-icon">✳</span>
            MACHINE LEARNING
          </div>
          <div className="floating-label floating-label-bottom">
            <span className="floating-icon">⌘</span>
            DATA SCIENCE
          </div>
          <p className="visual-caption">BASED IN GERMANY / 2026</p>
        </div>
      </section>

      <section className="metrics-strip">
        <div className="metrics-container">
          {[
            ["01", "Professional AI/ML experience"],
            ["09", "Listed projects"],
            ["M.SC.", "Data Science"],
            ["AI + DATA", "Core interests"],
          ].map(([value, label]) => (
            <div className="metric-item" key={label}>
              <p>{value}</p>
              <span>{label}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="about" className="content-section section-container">
        <SectionHeading
          number="01"
          eyebrow="ABOUT ME"
          title={<>Curiosity meets <span>technology.</span></>}
          description="A data science postgraduate with an engineering background and a passion for building useful intelligent systems."
        />

        <div className="about-grid">
          <div className="about-statement">
            <span className="quote-mark">“</span>
            <p>
              Technology becomes powerful when intelligence meets real-world
              problems.
            </p>
          </div>

          <div className="about-copy">
            <p>
              I am pursuing an M.Sc. in Data Science at the University of
              Europe for Applied Sciences in Germany. My undergraduate
              background is in Artificial Intelligence and Data Science.
            </p>
            <p>
              I enjoy working across the data and AI lifecycle — from
              collecting and preparing data to developing machine learning
              workflows, exploring computer vision and building practical
              applications.
            </p>
            <a href="#experience" className="text-link">
              Discover my experience <span>↗</span>
            </a>
          </div>
        </div>
      </section>

      <section id="experience" className="content-section section-muted">
        <div className="section-container">
          <SectionHeading
            number="02"
            eyebrow="EXPERIENCE"
            title={<>Experience that builds <span>perspective.</span></>}
            description="Professional experience in artificial intelligence and machine learning."
          />

          <article className="experience-card">
            <div className="experience-top">
              <div>
                <p className="card-kicker">ORBTRIX / BENGALURU, INDIA</p>
                <h3>AI/ML Engineer</h3>
              </div>
              <span className="date-pill">JAN 2026 — AUG 2026</span>
            </div>

            <div className="experience-divider" />

            <p className="experience-description">
              Worked on Satellite AI — Cloud Removal, involving satellite
              image processing, cloud-mask generation and image
              reconstruction workflows.
            </p>

            <div className="experience-tags">
              {["Python", "OpenCV", "Rasterio", "NumPy", "FastAPI"].map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>

            <Link href="/projects/satellite-ai" className="text-link">
              View related project <span>↗</span>
            </Link>
          </article>
        </div>
      </section>

      <section id="projects" className="content-section section-container">
        <SectionHeading
          number="03"
          eyebrow="SELECTED WORK"
          title={<>Ideas transformed into <span>projects.</span></>}
          description="A selection of projects across artificial intelligence, data science, computer vision and engineering."
        />

        <div className="project-toolbar">
          <span>PROJECT ARCHIVE</span>
          <span>09 PROJECTS / 2026</span>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <article
              key={project.number}
              className={`project-card ${project.featured ? "project-featured" : ""}`}
            >
              <div className="project-topline">
                <span className="project-number">{project.number}</span>
                {project.featured ? (
                  <span className="featured-label">✳ FEATURED</span>
                ) : (
                  <span className="project-cross">↗</span>
                )}
              </div>

              <p className="project-category">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">{project.description}</p>

              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>

              <div className="project-footer">
                {project.href ? (
                  <Link href={project.href}>
                    EXPLORE CASE STUDY <span>↗</span>
                  </Link>
                ) : project.github ? (
                  <a href={project.github} target="_blank" rel="noreferrer">
                    VIEW ON GITHUB <span>↗</span>
                  </a>
                ) : (
                  <a href="https://github.com/saleekali" target="_blank" rel="noreferrer">
                    EXPLORE GITHUB <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>

        <div className="all-projects-link">
          <a href="https://github.com/saleekali" target="_blank" rel="noreferrer">
            EXPLORE MORE ON GITHUB <span>↗</span>
          </a>
        </div>
      </section>

      <section id="skills" className="content-section section-muted">
        <div className="section-container">
          <SectionHeading
            number="04"
            eyebrow="TECHNICAL SKILLS"
            title={<>My technical <span>toolkit.</span></>}
            description="Tools and technologies explored through professional, academic and personal projects."
          />

          <div className="skills-grid">
            {skillGroups.map((group) => (
              <article className="skill-card" key={group.title}>
                <div className="skill-card-heading">
                  <span>{group.number}</span>
                  <span className="skill-symbol">✳</span>
                </div>
                <h3>{group.title}</h3>
                <p>{group.description}</p>
                <div className="skill-list">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="education" className="content-section section-container">
        <SectionHeading
          number="05"
          eyebrow="EDUCATION"
          title={<>The foundation behind <span>the work.</span></>}
          description="Academic background in artificial intelligence, data science and engineering."
        />

        <div className="education-grid">
          <EducationCard
            number="01"
            degree="M.Sc. Data Science"
            institution="University of Europe for Applied Sciences"
            location="Potsdam, Germany"
            period="September 2026 — September 2028"
          />
          <EducationCard
            number="02"
            degree="B.Tech. Artificial Intelligence and Data Science"
            institution="Dhanalakshmi Srinivasan Engineering College"
            location="Tamil Nadu, India"
            period="2020 — 2024"
            grade="7.14 / 10"
          />
        </div>
      </section>

      <section id="contact" className="contact-section section-container">
        <div className="contact-panel">
          <div className="contact-decoration contact-decoration-one" />
          <div className="contact-decoration contact-decoration-two" />

          <p className="section-eyebrow">06 / CONTACT</p>
          <p className="contact-overline">HAVE A PROJECT IN MIND?</p>

          <h2>
            Let&apos;s build
            <br />
            something <span>meaningful.</span>
          </h2>

          <p className="contact-description">
            Interested in AI, data science, technology or a potential
            collaboration? I&apos;d be happy to connect.
          </p>

          <a className="button-primary contact-button" href="mailto:saleekalig@gmail.com">
            Start a conversation <span>↗</span>
          </a>

          <div className="contact-details">
            <a href="mailto:saleekalig@gmail.com">saleekalig@gmail.com</a>
            <a href="https://github.com/saleekali" target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div className="footer-inner">
          <Link href="#home" className="brand">
            SALEEK<span>.</span>
          </Link>
          <p>© 2026 Saleek Ali Vallikkad. All rights reserved.</p>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>
    </main>
  );
}

function SectionHeading({
  number,
  eyebrow,
  title,
  description,
}: {
  number: string;
  eyebrow: string;
  title: React.ReactNode;
  description?: string;
}) {
  return (
    <div className="section-heading reveal">
      <div className="section-heading-label">
        <span>{number}</span>
        <p>{eyebrow}</p>
      </div>
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function EducationCard({
  number,
  degree,
  institution,
  location,
  period,
  grade,
}: {
  number: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
}) {
  return (
    <article className="education-card">
      <div className="education-top">
        <span>{number} / EDUCATION</span>
        <span className="education-icon">↗</span>
      </div>
      <p className="education-period">{period}</p>
      <h3>{degree}</h3>
      <p className="education-institution">{institution}</p>
      <p className="education-location">{location}</p>
      {grade && <p className="education-grade">GRADE: {grade}</p>}
    </article>
  );
}
