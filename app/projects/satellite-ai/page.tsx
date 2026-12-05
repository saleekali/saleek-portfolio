
import Image from "next/image";
import Link from "next/link";

const results = [
  {
    title: "Original Satellite Image",
    image: "/images/satellite-ai/satellite-original.jpg",
    description:
      "The original satellite image containing cloud-covered regions before processing.",
  },
  {
    title: "Detected Cloud Mask",
    image: "/images/satellite-ai/satellite-cloud-mask.jpg",
    description:
      "The cloud detection stage identifies cloud pixels and generates a mask highlighting affected regions.",
  },
  {
    title: "Reconstructed Image",
    image: "/images/satellite-ai/satellite-reconstructed.jpg",
    description:
      "The reconstruction stage processes cloud-affected regions to produce a cloud-reduced satellite image.",
  },
];

const technologies = [
  "Python",
  "NumPy",
  "OpenCV",
  "Rasterio",
  "FastAPI",
  "Image Processing",
  "Satellite Imagery",
];

export default function SatelliteAIPage() {
  return (
    <main className="min-h-screen bg-[#080b12] px-6 py-16 text-white">
      <div className="mx-auto max-w-6xl">

        {/* Back navigation */}
        <Link
          href="/"
          className="mb-10 inline-block text-cyan-400 transition hover:text-cyan-300"
        >
          ← Back to Portfolio
        </Link>

        {/* Project introduction */}
        <section className="mb-14">
          <p className="mb-4 text-sm font-bold uppercase tracking-[0.25em] text-cyan-400">
            Artificial Intelligence
          </p>

          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <h1 className="text-4xl font-bold md:text-5xl">
              Satellite AI – Cloud Removal
            </h1>

            <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-2 text-sm text-emerald-400">
              Completed
            </span>
          </div>

          <p className="max-w-4xl text-lg leading-8 text-slate-300">
            An AI-powered satellite image processing system designed to
            identify cloud-covered regions and reconstruct affected areas.
            The system processes satellite imagery, detects clouds, generates
            cloud masks, and applies image reconstruction techniques to
            produce a cloud-reduced output.
          </p>

          <p className="mt-5 max-w-4xl leading-8 text-slate-400">
            The project also includes a FastAPI backend that allows users
            to upload satellite images and receive processing results
            through an API. A sample execution produced 4.52% cloud
            coverage, a quality score of 95.48, and a TRANSMIT decision.
          </p>
        </section>

        {/* Project workflow */}
        <section className="mb-16">
          <div className="mb-8">
            <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
              Visual Documentation
            </p>
            <h2 className="text-3xl font-bold">
              Project Workflow & Results
            </h2>
            <p className="mt-3 text-slate-400">
              Visual stages from the original satellite image to the
              cloud detection mask and reconstructed output.
            </p>
          </div>

          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {results.map((result, index) => (
              <article
                key={result.title}
                className="overflow-hidden rounded-2xl border border-cyan-900/60 bg-slate-900/70 transition duration-300 hover:-translate-y-1 hover:border-cyan-400/60"
              >
                <div className="relative aspect-[4/3] bg-black">
                  <Image
                    src={result.image}
                    alt={result.title}
                    fill
                    className="object-contain p-3"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                </div>

                <div className="p-6">
                  <p className="mb-2 text-xs font-bold tracking-widest text-cyan-400">
                    STEP 0{index + 1}
                  </p>

                  <h3 className="mb-3 text-xl font-semibold text-white">
                    {result.title}
                  </h3>

                  <p className="text-sm leading-7 text-slate-400">
                    {result.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* API performance */}
        <section className="mb-16 rounded-2xl border border-slate-700 bg-slate-900/60 p-7 md:p-9">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-cyan-400">
            Sample Execution
          </p>

          <h2 className="mb-5 text-3xl font-bold">
            API Performance
          </h2>

          <p className="mb-8 max-w-3xl leading-8 text-slate-300">
            The FastAPI backend provides an image upload endpoint for
            satellite image analysis. The sample API execution returned
            the following results.
          </p>

          <div className="grid gap-6 sm:grid-cols-3">
            <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
              <p className="text-sm text-slate-400">
                Cloud Coverage
              </p>
              <p className="mt-3 text-3xl font-bold text-cyan-400">
                4.52%
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
              <p className="text-sm text-slate-400">
                Quality Score
              </p>
              <p className="mt-3 text-3xl font-bold text-cyan-400">
                95.48
              </p>
            </div>

            <div className="rounded-xl border border-slate-700 bg-slate-800/60 p-6">
              <p className="text-sm text-slate-400">
                Processing Decision
              </p>
              <p className="mt-3 text-3xl font-bold text-emerald-400">
                TRANSMIT
              </p>
            </div>
          </div>

          <p className="mt-5 text-xs text-slate-500">
            Results are from the sample execution demonstrated in the project.
          </p>
        </section>

        {/* Technologies */}
        <section className="mb-16">
          <h2 className="mb-6 text-3xl font-bold">
            Technologies Used
          </h2>

          <div className="flex flex-wrap gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-full border border-slate-700 bg-slate-800 px-5 py-3 text-sm text-slate-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </section>

        {/* GitHub */}
        <section className="rounded-2xl border border-cyan-900/60 bg-gradient-to-br from-slate-900 to-slate-950 p-8">
          <h2 className="mb-3 text-2xl font-bold">
            Explore the Project
          </h2>

          <p className="mb-6 text-slate-400">
            Explore my GitHub profile for more of my data science
            and AI projects.
          </p>

          <a
            href="https://github.com/saleekali"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-semibold text-cyan-400 transition hover:text-cyan-300"
          >
            Explore on GitHub ↗
          </a>
        </section>

        {/* Footer */}
        <footer className="mt-16 border-t border-slate-800 pt-8 text-center text-sm text-slate-500">
          © {new Date().getFullYear()} Saleek Ali Vallikkad
        </footer>

      </div>
    </main>
  );
}
