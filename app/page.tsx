
import Image from "next/image";

const projects = [
  {
    number: "01",
    title: "Berlin Air Quality Analysis",
    category: "Data Analytics",
    description:
      "Analysed Berlin air quality data from multiple sources through data collection, cleaning, integration, exploratory data analysis and statistical hypothesis testing.",
    technologies: ["Python", "Pandas", "EDA", "Statistics"],
  },
  {
    number: "02",
    title: "Satellite AI – Cloud Removal",
    category: "Artificial Intelligence",
    description:
      "An AI/ML project focused on satellite image cloud removal and image processing.",
    technologies: ["Python", "AI/ML", "Image Processing"],
  },
  {
    number: "03",
    title: "GoRide & QuickHop",
    category: "Data Analytics",
    description:
      "Ride-sharing data analysis exploring operational data and insights using SQL.",
    technologies: ["SQL", "Data Analysis"],
  },
  {
    number: "04",
    title: "Retail Inventory Management System",
    category: "Database Management",
    description:
      "A retail inventory management project focused on managing and querying inventory data.",
    technologies: ["PostgreSQL", "SQL", "Database Design"],
  },
  {
    number: "05",
    title: "AWS Clickstream Data Pipeline & Analytics",
    category: "Cloud & Data Engineering",
    description:
      "A cloud-based data pipeline project using AWS services to process and analyse clickstream data.",
    technologies: ["AWS S3", "AWS Glue", "Amazon Athena"],
  },
  {
    number: "06",
    title: "MEDI AI – Multi-Disease Prediction",
    category: "Machine Learning",
    description:
      "A healthcare-focused AI project for multi-disease prediction and drug recommendation.",
    technologies: ["Python", "Machine Learning", "AI"],
  },
  {
    number: "07",
    title: "Traffic Signal Violation Detection",
    category: "Computer Vision",
    description:
      "A computer vision project designed to detect traffic signal violations using object detection.",
    technologies: ["Python", "YOLOv3", "Computer Vision"],
  },
  {
    number: "08",
    title: "Face Recognition Attendance Management",
    category: "Artificial Intelligence",
    description:
      "An attendance management system using face recognition technology.",
    technologies: ["Python", "Face Recognition", "AI"],
  },
  {
    number: "09",
    title: "Tata GenAI Data Analytics",
    category: "Generative AI",
    description:
      "A project exploring the application of Generative AI in data analytics.",
    technologies: ["Generative AI", "Data Analytics"],
  },
];

const skillGroups = [
  {
    title: "Programming",
    skills: ["Python", "SQL", "JavaScript", "TypeScript"],
  },
  {
    title: "Data Science & AI",
    skills: [
      "Machine Learning",
      "Data Analysis",
      "Pandas",
      "NumPy",
      "Statistics",
      "Computer Vision",
      "Generative AI",
    ],
  },
  {
    title: "Tools & Technologies",
    skills: [
      "Git",
      "GitHub",
      "PostgreSQL",
      "AWS S3",
      "AWS Glue",
      "Amazon Athena",
      "Power BI",
    ],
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
    grade: "7.14 / 10 CGPA",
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

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="mb-12 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-4 leading-7 text-slate-400">{description}</p>
      )}
    </div>
  );
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#080b12] text-white">
      {/* Background effects */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-40 top-20 h-96 w-96 rounded-full bg-cyan-500/10 blur-[130px]" />
        <div className="absolute -right-40 top-[35%] h-96 w-96 rounded-full bg-purple-500/10 blur-[130px]" />
      </div>

      {/* Navigation */}
      <header className="relative z-10 border-b border-white/10 bg-[#080b12]/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 lg:px-10">
          <a href="#" className="text-xl font-bold tracking-tight">
            SALEEK<span className="text-cyan-400">.</span>
          </a>

          <div className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
            <a href="#about" className="transition hover:text-cyan-400">About</a>
            <a href="#skills" className="transition hover:text-cyan-400">Skills</a>
            <a href="#experience" className="transition hover:text-cyan-400">Experience</a>
            <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
            <a href="#education" className="transition hover:text-cyan-400">Education</a>
            <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
          </div>

          <a
            href="mailto:saleekalig@gmail.com"
            className="rounded-full border border-cyan-400/40 px-5 py-2 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
          >
            Let's Talk
          </a>
        </nav>
      </header>

      {/* Hero */}
      <section className="relative z-10 mx-auto grid min-h-[85vh] max-w-7xl items-center gap-14 px-6 py-20 md:grid-cols-2 lg:px-10">
        <div>
          <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Data Science & AI/ML
          </div>

          <p className="mb-4 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
            Hello, I'm
          </p>

          <h1 className="text-5xl font-extrabold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            SALEEK ALI
            <span className="block bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-500 bg-clip-text text-transparent">
              VALLIKKAD
            </span>
          </h1>

          <h2 className="mt-6 text-xl font-medium text-slate-200 sm:text-2xl">
            Data Science & AI/ML Enthusiast
          </h2>

          <p className="mt-6 max-w-xl leading-8 text-slate-400">
            I am a Data Science postgraduate student passionate about
            transforming data into meaningful insights and building
            intelligent solutions using analytics, machine learning and AI.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-7 py-3.5 font-semibold text-slate-950 transition hover:scale-105"
            >
              Explore My Work
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-300"
            >
              Contact Me
            </a>
          </div>

          <div className="mt-10 flex flex-wrap gap-6 text-sm text-slate-400">
            <a
              href="https://github.com/saleekali"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              GitHub ↗
            </a>
            <a
              href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              LinkedIn ↗
            </a>
            <span>Based in Germany</span>
          </div>
        </div>

        {/* Profile picture */}
        <div className="relative mx-auto w-full max-w-sm">
          <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-cyan-400/30 to-purple-500/30 opacity-70 blur-3xl" />

          <div className="relative aspect-[4/5] overflow-hidden rounded-[2rem] border border-white/15 bg-slate-900 shadow-2xl shadow-cyan-950/30">
            <Image
              src="/images/profile.jpg"
              alt="Saleek Ali Vallikkad"
              fill
              priority
              sizes="(max-width: 768px) 90vw, 400px"
              className="object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#080b12]/30 via-transparent to-transparent" />
          </div>

          <div className="absolute -bottom-5 -left-5 rounded-2xl border border-white/10 bg-[#111827]/95 px-5 py-4 shadow-xl backdrop-blur">
            <p className="text-sm font-semibold text-white">AI • Data • Innovation</p>
            <p className="mt-1 text-xs text-slate-400">Building with purpose</p>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Get to know me"
            title="About Me"
            description="A little about my background, interests and professional journey."
          />

          <div className="grid gap-8 md:grid-cols-[1.4fr_1fr]">
            <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8">
              <h3 className="mb-5 text-2xl font-semibold">Turning data into insights</h3>
              <p className="leading-8 text-slate-400">
                I hold a Bachelor's degree in Artificial Intelligence and
                am currently pursuing my Master's in Data Science in Germany.
                My interests include data analytics, machine learning,
                artificial intelligence and cloud-based data solutions.
              </p>
              <p className="mt-5 leading-8 text-slate-400">
                Through academic, personal and professional projects, I have
                explored different ways to collect, process, analyse and
                interpret data while developing practical technical skills.
              </p>
            </div>

            <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-purple-500/10 p-8">
              <p className="text-sm uppercase tracking-widest text-cyan-300">
                My focus
              </p>
              <div className="mt-6 space-y-5">
                {[
                  "Data Science & Analytics",
                  "Artificial Intelligence",
                  "Machine Learning",
                  "Cloud Data Engineering",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" />
                    <span className="text-slate-200">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="What I work with"
            title="Technical Skills"
            description="Technologies and tools I have worked with across my projects and learning journey."
          />

          <div className="grid gap-6 md:grid-cols-3">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition hover:-translate-y-1 hover:border-cyan-400/30"
              >
                <h3 className="mb-6 text-xl font-semibold">{group.title}</h3>
                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience */}
      <section id="experience" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Professional journey"
            title="Experience"
            description="My professional experience and project contributions."
          />

          <div className="space-y-6">
            {experience.map((item) => (
              <div
                key={item.company}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
              >
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <h3 className="text-2xl font-semibold">{item.role}</h3>
                    <p className="mt-2 text-lg text-cyan-300">{item.company}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.location}</p>
                  </div>
                  <span className="rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
                    {item.period}
                  </span>
                </div>
                <p className="mt-6 max-w-3xl leading-7 text-slate-400">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section id="projects" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Selected work"
            title="My Projects"
            description="A collection of projects across data science, analytics, artificial intelligence and cloud technologies."
          />

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.number}
                className="group flex flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 transition duration-300 hover:-translate-y-2 hover:border-cyan-400/40 hover:bg-white/[0.05]"
              >
                <div className="mb-7 flex items-center justify-between">
                  <span className="text-3xl font-bold text-white/20">
                    {project.number}
                  </span>
                  <span className="rounded-full border border-emerald-400/20 bg-emerald-400/5 px-3 py-1 text-xs text-emerald-300">
                    Completed
                  </span>
                </div>

                <p className="mb-3 text-xs font-semibold uppercase tracking-widest text-cyan-400">
                  {project.category}
                </p>

                <h3 className="text-xl font-semibold leading-snug text-white transition group-hover:text-cyan-300">
                  {project.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-slate-400">
                  {project.description}
                </p>

                <div className="mt-7 flex flex-wrap gap-2">
                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="rounded-full bg-white/5 px-3 py-1.5 text-xs text-slate-300"
                    >
                      {technology}
                    </span>
                  ))}
                </div>

                <a
                  href="https://github.com/saleekali"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-cyan-300 transition hover:gap-4"
                >
                  Explore on GitHub <span>↗</span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Education */}
      <section id="education" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            eyebrow="Academic background"
            title="Education"
            description="My academic journey in artificial intelligence and data science."
          />

          <div className="grid gap-6 md:grid-cols-2">
            {education.map((item) => (
              <div
                key={item.degree}
                className="rounded-3xl border border-white/10 bg-white/[0.03] p-8"
              >
                <div className="mb-6 inline-flex rounded-xl bg-cyan-400/10 p-3 text-2xl">
                  🎓
                </div>
                <h3 className="text-xl font-semibold">{item.degree}</h3>
                <p className="mt-3 text-cyan-300">{item.institution}</p>
                <p className="mt-2 text-sm text-slate-400">{item.location}</p>
                <p className="mt-5 text-sm text-slate-500">{item.period}</p>
                {item.grade && (
                  <p className="mt-3 text-sm text-slate-300">
                    Grade: {item.grade}
                  </p>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 scroll-mt-24 px-6 py-24 lg:px-10">
        <div className="mx-auto max-w-5xl rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 via-blue-500/5 to-purple-500/10 p-8 text-center sm:p-14">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
            Get in touch
          </p>

          <h2 className="text-3xl font-bold sm:text-5xl">
            Let's Build Something
            <span className="block text-cyan-400">Meaningful Together.</span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl leading-8 text-slate-400">
            I'm interested in opportunities involving data science,
            data analytics, artificial intelligence and machine learning.
            Feel free to connect with me.
          </p>

          <a
            href="mailto:saleekalig@gmail.com"
            className="mt-9 inline-flex rounded-full bg-gradient-to-r from-cyan-400 to-blue-500 px-8 py-4 font-semibold text-slate-950 transition hover:scale-105"
          >
            Get In Touch ↗
          </a>

          <p className="mt-5 text-sm text-slate-400">
            saleekalig@gmail.com
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>© 2026 Saleek Ali Vallikkad. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="https://github.com/saleekali"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/saleek-ali-vallikkad-a27147281/"
              target="_blank"
              rel="noreferrer"
              className="transition hover:text-cyan-400"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </footer>
    </main>
  );
}
