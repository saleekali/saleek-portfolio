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
      "Implemented an end-to-end clickstream analytics workflow for AnyCompany Café using EC2, Apache, CloudWatch Logs, Logs Insights, CloudWatch Dashboards and Amazon S3. Analyzed simulated website activity and geographic request patterns.",
    tags: [
      "AWS EC2",
      "Apache",
      "CloudWatch",
      "Logs Insights",
      "Amazon S3",
      "IAM",
    ],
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
    title: "Programming & Data",
    skills: ["Python", "SQL", "Pandas", "NumPy", "PostgreSQL"],
  },
  {
    title: "AI & Machine Learning",
    skills: ["Machine Learning", "Computer Vision", "YOLOv3", "OpenCV"],
  },
  {
    title: "Data Science",
    skills: ["Data Cleaning", "EDA", "Statistics", "Data Integration"],
  },
  {
    title: "Cloud & Development",
    skills: [
      "AWS EC2",
      "AWS S3",
      "CloudWatch",
      "FastAPI",
      "Git",
      "GitHub",
    ],
  },
];

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#07090d] text-white">
      {/* Ambient background */}
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="absolute -left-48 top-20 h-[500px] w-[500px] rounded-full bg-cyan-500/[0.08] blur-[150px]" />
        <div className="absolute -right-48 top-[650px] h-[500px] w-[500px] rounded-full bg-blue-600/[0.08] blur-[150px]" />
      </div>

      <div className="relative z-10">
        {/* Navigation */}
        <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#07090d]/85 backdrop-blur-2xl">
          <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
            <Link href="#home" className="text-xl font-black tracking-tight">
              SALEEK<span className="text-cyan-400">.</span>
            </Link>

            <div className="hidden items-center gap-7 text-sm text-slate-400 md:flex">
              {["About", "Experience", "Projects", "Skills", "Education"].map(
                (item) => (
                  <Link
                    key={item}
                    href={`#${item.toLowerCase()}`}
                    className="transition hover:text-cyan-300"
                  >
                    {item}
                  </Link>
                )
              )}
            </div>

            <a
              href="mailto:saleekalig@gmail.com"
              className="rounded-full border border-cyan-400/40 px-5 py-2.5 text-xs font-bold text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
            >
              LET'S TALK ↗
            </a>
          </nav>
        </header>

        {/* Hero */}
        <section
          id="home"
          className="mx-auto grid min-h-[720px] max-w-7xl items-center gap-16 px-6 py-24 md:grid-cols-[1.2fr_0.8fr]"
        >
          <div>
            <div className="mb-9 inline-flex items-center gap-3 rounded-full border border-cyan-400/20 bg-cyan-400/[0.06] px-4 py-2 text-xs text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              M.Sc. DATA SCIENCE · GERMANY
            </div>

            <p className="mb-5 text-xs font-bold tracking-[0.35em] text-slate-500">
              HELLO, I'M
            </p>

            <h1 className="text-5xl font-black leading-[1.08] tracking-[-0.05em] sm:text-7xl lg:text-[88px]">
              Saleek Ali
              <span className="block bg-gradient-to-r from-cyan-300 via-sky-400 to-blue-500 bg-clip-text text-transparent">
                Vallikkad.
              </span>
            </h1>

            <h2 className="mt-8 text-xl font-semibold text-slate-200 sm:text-2xl">
              AI/ML Engineer <span className="text-cyan-400">·</span> Data
              Science
            </h2>

            <p className="mt-6 max-w-xl text-base leading-8 text-slate-400">
              I build intelligent applications and data-driven solutions.
              My interests span machine learning, computer vision, data
              analytics and turning complex problems into practical technology.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-cyan-400 px-7 py-4 text-sm font-bold text-[#061016] transition hover:-translate-y-1 hover:bg-cyan-300"
              >
                Explore my work ↗
              </a>
              <a
                href="mailto:saleekalig@gmail.com"
                className="rounded-xl border border-white/15 px-7 py-4 text-sm font-semibold transition hover:border-cyan-400/50 hover:text-cyan-300"
              >
                Get in touch
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-7 text-sm text-slate-500">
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

          {/* Profile */}
          <div className="mx-auto w-full max-w-[390px]">
            <div className="relative rounded-[2rem] border border-white/10 bg-gradient-to-br from-cyan-400/20 via-[#111827] to-blue-500/10 p-3 shadow-2xl shadow-cyan-950/30">
              <div className="absolute -inset-4 -z-10 rounded-[2.5rem] bg-cyan-400/[0.07] blur-3xl" />
              <Image
                src="/images/profile.jpg"
                alt="Saleek Ali Vallikkad"
                width={780}
                height={975}
                priority
                className="aspect-[4/5] w-full rounded-[1.5rem] object-cover"
              />
              <div className="px-4 py-6">
                <p className="text-xl font-bold">Saleek Ali Vallikkad</p>
                <p className="mt-2 text-sm text-slate-400">
                  Artificial Intelligence · Data · Technology
                </p>
              </div>
            </div>
            <p className="mt-6 text-center text-xs tracking-[0.2em] text-slate-600">
              BASED IN GERMANY
            </p>
          </div>
        </section>

        {/* Highlights */}
        <section className="border-y border-white/[0.07] bg-white/[0.02]">
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-6 py-10 md:grid-cols-4">
            {[
              ["01", "Professional AI/ML experience"],
              ["09", "Listed projects"],
              ["M.Sc.", "Data Science"],
              ["AI + DATA", "Core interests"],
            ].map(([value, label]) => (
              <div key={label}>
                <p className="text-3xl font-black tracking-tight text-cyan-300">
                  {value}
                </p>
                <p className="mt-2 text-xs leading-5 text-slate-500">{label}</p>
              </div>
            ))}
          </div>
        </section>

        {/* About */}
        <section id="about" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-28">
          <SectionHeading
            eyebrow="01 / ABOUT"
            title="Curiosity meets technology."
            description="A data science postgraduate with an engineering background and a passion for building useful intelligent systems."
          />

          <div className="grid gap-8 md:grid-cols-2">
            <p className="leading-8 text-slate-400">
              I am pursuing an M.Sc. in Data Science at the University of
              Europe for Applied Sciences in Germany. My undergraduate
              background is in Artificial Intelligence and Data Science.
            </p>
            <p className="leading-8 text-slate-400">
              I enjoy working across the data and AI lifecycle — from
              collecting and preparing data to developing machine learning
              workflows, exploring computer vision and building practical
              applications.
            </p>
          </div>
        </section>

        {/* Experience */}
        <section
          id="experience"
          className="scroll-mt-28 border-y border-white/[0.07] bg-white/[0.02]"
        >
          <div className="mx-auto max-w-7xl px-6 py-28">
            <SectionHeading
              eyebrow="02 / EXPERIENCE"
              title="Experience that builds perspective."
              description="Professional experience in artificial intelligence and machine learning."
            />

            <article className="max-w-4xl rounded-3xl border border-white/10 bg-[#0d1119] p-8 sm:p-10">
              <div className="flex flex-wrap items-start justify-between gap-5">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-cyan-300">
                    ORBTRIX · BENGALURU, INDIA
                  </p>
                  <h3 className="mt-4 text-2xl font-bold">AI/ML Engineer</h3>
                </div>
                <span className="rounded-full border border-white/10 px-4 py-2 text-xs text-slate-400">
                  Jan 2026 — Aug 2026
                </span>
              </div>
              <p className="mt-7 max-w-3xl leading-8 text-slate-400">
                Worked on Satellite AI — Cloud Removal, involving satellite
                image processing, cloud-mask generation and image
                reconstruction workflows.
              </p>
              <Link
                href="/projects/satellite-ai"
                className="mt-7 inline-block text-sm font-bold text-cyan-300 hover:text-white"
              >
                View related project ↗
              </Link>
            </article>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="scroll-mt-28 mx-auto max-w-7xl px-6 py-28">
          <SectionHeading
            eyebrow="03 / SELECTED WORK"
            title="Things I've built."
            description="A selection of projects across artificial intelligence, data science, computer vision and engineering."
          />

          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.number}
                className={`group rounded-3xl border p-7 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/40 sm:p-8 ${
                  project.featured
                    ? "border-cyan-400/30 bg-gradient-to-br from-cyan-400/[0.09] to-blue-500/[0.04]"
                    : "border-white/[0.08] bg-[#0d1119]"
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-3xl font-black text-white/20">
                    {project.number}
                  </span>
                  {project.featured && (
                    <span className="rounded-full border border-cyan-400/30 px-3 py-1 text-[10px] font-bold tracking-wider text-cyan-300">
                      FEATURED PROJECT
                    </span>
                  )}
                </div>
                <p className="mt-8 text-[10px] font-bold tracking-[0.2em] text-cyan-400">
                  {project.category}
                </p>
                <h3 className="mt-3 text-xl font-bold transition group-hover:text-cyan-300">
                  {project.title}
                </h3>
                <p className="mt-4 min-h-[90px] text-sm leading-7 text-slate-400">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-2 text-xs text-slate-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="mt-7 border-t border-white/[0.08] pt-5">
                  {project.href ? (
                    <Link
                      href={project.href}
                      className="text-sm font-bold text-cyan-300 hover:text-white"
                    >
                      Explore case study ↗
                    </Link>
                  ) : project.github ? (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-slate-300 hover:text-cyan-300"
                    >
                      View project on GitHub ↗
                    </a>
                  ) : (
                    <a
                      href="https://github.com/saleekali"
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm font-bold text-slate-300 hover:text-cyan-300"
                    >
                      Explore GitHub ↗
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Skills */}
        <section
          id="skills"
          className="scroll-mt-28 border-y border-white/[0.07] bg-white/[0.02]"
        >
          <div className="mx-auto max-w-7xl px-6 py-28">
            <SectionHeading
              eyebrow="04 / TECHNICAL SKILLS"
              title="My technical toolkit."
              description="Tools and technologies explored through professional, academic and personal projects."
            />

            <div className="grid gap-5 sm:grid-cols-2">
              {skillGroups.map((group) => (
                <div
                  key={group.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0d1119] p-7"
                >
                  <h3 className="mb-6 font-bold">{group.title}</h3>
                  <div className="flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-sm text-slate-300"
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

        {/* Education */}
        <section
          id="education"
          className="scroll-mt-28 mx-auto max-w-7xl px-6 py-28"
        >
          <SectionHeading
            eyebrow="05 / EDUCATION"
            title="Academic foundation."
          />

          <div className="grid gap-5 md:grid-cols-2">
            <EducationCard
              degree="M.Sc. Data Science"
              institution="University of Europe for Applied Sciences"
              location="Potsdam, Germany"
              period="September 2026 — September 2028"
            />
            <EducationCard
              degree="B.Tech. Artificial Intelligence and Data Science"
              institution="Dhanalakshmi Srinivasan Engineering College"
              location="Tamil Nadu, India"
              period="2020 — 2024"
              grade="7.14 / 10"
            />
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="scroll-mt-28 px-6 pb-24">
          <div className="mx-auto max-w-7xl overflow-hidden rounded-[2rem] border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.10] via-[#101722] to-blue-500/[0.08] px-7 py-20 text-center sm:px-16">
            <p className="text-xs font-bold tracking-[0.3em] text-cyan-300">
              06 / CONTACT
            </p>
            <h2 className="mt-6 text-4xl font-black tracking-tight sm:text-6xl">
              Let's build something
              <span className="block text-cyan-300">meaningful.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl leading-8 text-slate-400">
              Interested in AI, data science, technology or a potential
              collaboration? I'd be happy to connect.
            </p>
            <a
              href="mailto:saleekalig@gmail.com"
              className="mt-9 inline-flex rounded-xl bg-cyan-400 px-8 py-4 text-sm font-bold text-[#061016] transition hover:-translate-y-1 hover:bg-cyan-300"
            >
              Start a conversation ↗
            </a>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/[0.07] px-6 py-9">
          <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 text-center sm:flex-row">
            <p className="text-sm text-slate-500">
              © 2026 Saleek Ali Vallikkad. All rights reserved.
            </p>
            <div className="flex gap-6 text-sm text-slate-500">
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
              <a
                href="mailto:saleekalig@gmail.com"
                className="hover:text-cyan-300"
              >
                Email
              </a>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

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
    <div className="mb-12">
      <p className="mb-4 text-xs font-bold tracking-[0.25em] text-cyan-400">
        {eyebrow}
      </p>
      <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
        {title}
      </h2>
      {description && (
        <p className="mt-5 max-w-2xl leading-8 text-slate-400">
          {description}
        </p>
      )}
    </div>
  );
}

function EducationCard({
  degree,
  institution,
  location,
  period,
  grade,
}: {
  degree: string;
  institution: string;
  location: string;
  period: string;
  grade?: string;
}) {
  return (
    <article className="rounded-2xl border border-white/[0.08] bg-[#0d1119] p-8">
      <p className="text-xs font-semibold text-cyan-300">{period}</p>
      <h3 className="mt-5 text-xl font-bold">{degree}</h3>
      <p className="mt-4 text-slate-300">{institution}</p>
      <p className="mt-2 text-sm text-slate-500">{location}</p>
      {grade && <p className="mt-4 text-sm text-slate-400">Grade: {grade}</p>}
    </article>
  );
}