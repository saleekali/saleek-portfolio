
const projects = [
  {
    number: "01",
    category: "DATA ANALYTICS",
    title: "Berlin Air Quality Analysis",
    description:
      "Analysed Berlin air-quality measurements through data collection, cleaning, integration, exploratory data analysis and statistical hypothesis testing.",
    tags: ["Python", "Pandas", "Data Cleaning", "EDA", "Statistics"],
    featured: false,
  },
  {
    number: "02",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Satellite AI – Cloud Removal",
    description:
      "Developed a satellite image-processing system to identify cloud-covered regions, generate cloud masks and reconstruct affected areas. Includes a FastAPI backend for image uploads and analysis. A sample execution reported 4.52% cloud coverage, a 95.48 quality score and a TRANSMIT decision.",
    tags: ["Python", "NumPy", "OpenCV", "Rasterio", "FastAPI", "Image Processing"],
    featured: true,
    projectUrl: "/projects/satellite-ai",
  },
  {
    number: "03",
    category: "DATA ANALYTICS",
    title: "GoRide & QuickHop",
    description:
      "Ride-sharing data analysis project focused on exploring and analysing operational data using SQL.",
    tags: ["SQL", "Data Analysis"],
    featured: false,
  },
  {
    number: "04",
    category: "DATABASE MANAGEMENT",
    title: "Retail Inventory Management System",
    description:
      "Designed a retail inventory management solution using PostgreSQL.",
    tags: ["PostgreSQL", "SQL", "Database Design"],
    featured: false,
  },
  {
    number: "05",
    category: "CLOUD & DATA ENGINEERING",
    title: "AWS Clickstream Data Pipeline",
    description:
      "Built a cloud-based clickstream data pipeline and analytics workflow using AWS services.",
    tags: ["AWS S3", "AWS Glue", "Amazon Athena"],
    featured: false,
  },
  {
    number: "06",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "MEDI AI – Multi-Disease Prediction",
    description:
      "Developed a multi-disease prediction project with a drug recommendation component.",
    tags: ["Python", "Machine Learning", "AI"],
    featured: false,
  },
  {
    number: "07",
    category: "COMPUTER VISION",
    title: "Traffic Signal Violation Detection",
    description:
      "Computer vision project using YOLOv3 for traffic signal violation detection.",
    tags: ["Python", "YOLOv3", "Computer Vision"],
    featured: false,
  },
  {
    number: "08",
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Face Recognition Attendance Management",
    description:
      "Created an attendance management project using face recognition techniques.",
    tags: ["Python", "Face Recognition", "AI"],
    featured: false,
  },
  {
    number: "09",
    category: "GENERATIVE AI",
    title: "Tata GenAI Data Analytics",
    description:
      "Completed a project involving Generative AI and data analytics.",
    tags: ["Generative AI", "Data Analytics"],
    featured: false,
  },
];

const skills = [
  {
    title: "Programming",
    items: ["Python", "SQL"],
  },
  {
    title: "Data Science",
    items: ["Pandas", "NumPy", "Data Cleaning", "EDA", "Statistics"],
  },
  {
    title: "AI & Machine Learning",
    items: ["Machine Learning", "Computer Vision", "YOLOv3", "OpenCV"],
  },
  {
    title: "Tools & Technologies",
    items: ["PostgreSQL", "FastAPI", "Git", "GitHub"],
  },
  {
    title: "Cloud & Data Engineering",
    items: ["AWS S3", "AWS Glue", "Amazon Athena"],
  },
];

const education = [
  {
    degree: "M.Sc. Data Science",
    institution: "University of Europe for Applied Sciences",
    location: "Potsdam, Germany",
    period: "September 2026 – September 2028",
  },
  {
    degree: "B.Tech. Artificial Intelligence",
    institution: "Dhanalakshmi Srinivasan Engineering College",
    location: "Tamil Nadu, India",
    period: "June 2020 – May 2024",
    grade: "7.14 / 10",
  },
];

const experience = [
  {
    role: "AI/ML Engineer",
    company: "Orbtrix",
    location: "Bengaluru, India",
    period: "January 2026 – August 2026",
    description:
      "Worked on the Satellite AI – Cloud Removal project, involving artificial intelligence and machine learning for satellite image processing.",
  },
];

function SectionTitle({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-10">
      <p className="mb-3 text-xs font-bold tracking-[0.25em] text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 max-w-2xl leading-7 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      <div className="pointer-events-none fixed inset-0 -z-0">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-[700px] h-96 w-96 rounded-full bg-purple-500/10 blur-[130px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <header className="sticky top-0 z-50 border-b border-white/10 bg-[#080b12]/90 backdrop-blur-xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <a href="#home" className="text-lg font-black tracking-tight">
              SALEEK<span className="text-cyan-400">.</span>
            </a>

            <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
              <a className="transition hover:text-cyan-400" href="#about">About</a>
              <a className="transition hover:text-cyan-400" href="#experience">Experience</a>
              <a className="transition hover:text-cyan-400" href="#projects">Projects</a>
              <a className="transition hover:text-cyan-400" href="#skills">Skills</a>
              <a className="transition hover:text-cyan-400" href="#education">Education</a>
              <a className="transition hover:text-cyan-400" href="#contact">Contact</a>
            </div>

            <a
              href="mailto:saleekalig@gmail.com"
              className="rounded-full border border-cyan-400/40 px-4 py-2 text-xs font-semibold text-cyan-300 transition hover:bg-cyan-400 hover:text-slate-950"
            >
              Get in touch ↗
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section
          id="home"
          className="mx-auto grid min-h-[650px] max-w-7xl items-center gap-14 px-6 py-24 md:grid-cols-[1.3fr_0.7fr]"
        >
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-xs font-medium text-cyan-300">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              M.Sc. Data Science Student · Germany
            </div>

            <p className="mb-4 text-sm font-semibold tracking-[0.25em] text-slate-400">
              HELLO, I'M
            </p>

            <h1 className="text-5xl font-black leading-[1.1] tracking-tight sm:text-6xl lg:text-7xl">
              Saleek Ali
              <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                Vallikkad.
              </span>
            </h1>

            <h2 className="mt-7 text-xl font-semibold text-slate-200 sm:text-2xl">
              Data Science & AI/ML Enthusiast
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-8 text-slate-400">
              I build data-driven solutions and explore the possibilities of
              artificial intelligence, machine learning and analytics.
              Passionate about transforming data into meaningful insights
              and practical applications.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-cyan-400 px-6 py-3.5 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
              >
                Explore My Work ↗
              </a>
              <a
                href="mailto:saleekalig@gmail.com"
                className="rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                Contact Me
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-5 text-sm text-slate-400">
              <a
                href="https://github.com/saleekali"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-300"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-cyan-300"
              >
                LinkedIn ↗
              </a>
              <a
                href="mailto:saleekalig@gmail.com"
                className="transition hover:text-cyan-300"
              >
                Email ↗
              </a>
            </div>
          </div>

          <div className="mx-auto w-full max-w-[340px]">
            <div className="rounded-[2rem] border border-cyan-400/30 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 p-3 shadow-2xl shadow-cyan-950/30">
              <img
                src="/images/profile.jpg"
                alt="Saleek Ali Vallikkad"
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
              />
              <div className="px-3 py-5">
                <p className="text-lg font-bold">Saleek Ali Vallikkad</p>
                <p className="mt-1 text-sm text-slate-400">
                  Data Science · AI · Machine Learning
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-24 border-y border-white/5 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <SectionTitle
              eyebrow="ABOUT ME"
              title="Turning data into meaningful solutions."
              description="A little about my background and interests."
            />
            <div className="grid gap-8 md:grid-cols-2">
              <p className="leading-8 text-slate-400">
                I am a Data Science postgraduate student at the University of
                Europe for Applied Sciences in Germany, with an undergraduate
                background in Artificial Intelligence. My interests include
                data analytics, machine learning, computer vision and
                cloud-based data solutions.
              </p>
              <p className="leading-8 text-slate-400">
                Through academic and practical projects, I have worked with
                datasets, developed analytical workflows and explored
                AI-powered applications. I enjoy learning new technologies
                and applying them to real-world problems.
              </p>
            </div>
          </div>
        </section>

        {/* Experience */}
        <section id="experience" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-24">
          <SectionTitle
            eyebrow="PROFESSIONAL EXPERIENCE"
            title="Where I've worked."
          />
          <div className="max-w-3xl rounded-2xl border border-white/10 bg-white/[0.03] p-7 sm:p-9">
            {experience.map((item) => (
              <div key={item.company}>
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-xl font-bold text-white">{item.role}</h3>
                    <p className="mt-2 text-cyan-300">{item.company}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.location}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-3 py-1.5 text-xs text-cyan-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-6 leading-7 text-slate-400">{item.description}</p>
                <p className="mt-5 text-sm text-slate-500">
                  Related project: Satellite AI – Cloud Removal
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-24 border-y border-white/5 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <SectionTitle
              eyebrow="SELECTED WORK"
              title="Projects & applications."
              description="A collection of academic, technical and practical projects across data science, analytics and artificial intelligence."
            />

            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <article
                  key={project.number}
                  className={`group rounded-2xl border p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 ${
                    project.featured
                      ? "border-cyan-400/30 bg-gradient-to-br from-cyan-400/[0.07] to-purple-500/[0.07]"
                      : "border-white/10 bg-[#10141e]"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-3xl font-black text-white/20">
                      {project.number}
                    </span>
                    <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
                      Completed
                    </span>
                  </div>

                  <p className="mt-8 text-xs font-bold tracking-[0.18em] text-cyan-400">
                    {project.category}
                  </p>

                  <h3 className="mt-3 text-xl font-bold text-white transition group-hover:text-cyan-300">
                    {project.title}
                  </h3>

                  <p className="mt-4 min-h-[100px] text-sm leading-7 text-slate-400">
                    {project.description}
                  </p>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full bg-white/[0.06] px-3 py-1.5 text-xs text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="mt-7 border-t border-white/10 pt-5">
                    {project.featured ? (
                      <a
                        href="/projects/satellite-ai"
                        className="text-sm font-bold text-cyan-300 transition hover:text-white"
                      >
                        Explore project case study ↗
                      </a>
                    ) : (
                      <a
                        href="https://github.com/saleekali"
                        target="_blank"
                        rel="noreferrer"
                        className="text-sm font-bold text-cyan-300 transition hover:text-white"
                      >
                        Explore GitHub profile ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Skills */}
        <section id="skills" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-24">
          <SectionTitle
            eyebrow="TECHNICAL SKILLS"
            title="Tools I work with."
            description="Technologies and areas I have explored through my education and projects."
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {skills.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="mb-5 font-bold text-white">{group.title}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-sm text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section id="education" className="scroll-mt-24 border-y border-white/5 bg-white/[0.02]">
          <div className="mx-auto max-w-7xl px-6 py-24">
            <SectionTitle
              eyebrow="EDUCATION"
              title="Academic background."
            />
            <div className="grid gap-5 md:grid-cols-2">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="rounded-2xl border border-white/10 bg-[#10141e] p-7"
                >
                  <p className="text-sm text-cyan-300">{item.period}</p>
                  <h3 className="mt-4 text-xl font-bold">{item.degree}</h3>
                  <p className="mt-3 text-slate-300">{item.institution}</p>
                  <p className="mt-2 text-sm text-slate-500">{item.location}</p>
                  {item.grade && (
                    <p className="mt-4 text-sm text-slate-400">
                      Grade: {item.grade}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-24 mx-auto max-w-7xl px-6 py-24">
          <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] to-purple-500/[0.08] px-7 py-16 text-center sm:px-12">
            <p className="text-xs font-bold tracking-[0.25em] text-cyan-300">
              LET'S CONNECT
            </p>
            <h2 className="mt-5 text-3xl font-black sm:text-5xl">
              Have an opportunity in mind?
            </h2>
            <p className="mx-auto mt-5 max-w-xl leading-7 text-slate-400">
              I am interested in connecting with professionals, exploring
              opportunities and discussing data science and AI projects.
            </p>
            <a
              href="mailto:saleekalig@gmail.com"
              className="mt-9 inline-flex rounded-xl bg-cyan-400 px-7 py-4 text-sm font-bold text-slate-950 transition hover:bg-cyan-300"
            >
              Get in touch ↗
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 px-6 py-8">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row">
            <p>© 2026 Saleek Ali Vallikkad. All rights reserved.</p>
            <div className="flex gap-5">
              <a
                href="https://github.com/saleekali"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-300"
              >
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
                target="_blank"
                rel="noreferrer"
                className="hover:text-cyan-300"
              >
                LinkedIn
              </a>
              <a href="mailto:saleekalig@gmail.com" className="hover:text-cyan-300">
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}
