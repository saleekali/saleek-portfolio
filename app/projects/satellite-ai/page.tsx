
import Image from "next/image";
import Link from "next/link";

const technologies = [
  "Python",
  "NumPy",
  "OpenCV",
  "Rasterio",
  "FastAPI",
  "Image Processing",
  "Satellite Imagery",
];

const workflow = [
  {
    number: "01",
    title: "Image input",
    description:
      "Load satellite imagery and prepare the image for processing.",
  },
  {
    number: "02",
    title: "Cloud detection",
    description:
      "Identify cloud-obscured regions and generate a cloud mask.",
  },
  {
    number: "03",
    title: "Image reconstruction",
    description:
      "Apply image-processing techniques to reconstruct masked regions.",
  },
  {
    number: "04",
    title: "Output analysis",
    description:
      "Evaluate the processed image and present the output for inspection.",
  },
];

const results = [
  {
    title: "Original satellite image",
    description: "Input imagery before cloud processing.",
    image: "/images/satellite-ai/satellite-original.jpg",
  },
  {
    title: "Detected cloud mask",
    description: "Identified regions selected for reconstruction.",
    image: "/images/satellite-ai/satellite-cloud-mask.jpg",
  },
  {
    title: "Reconstructed image",
    description: "Processed output after the reconstruction workflow.",
    image: "/images/satellite-ai/satellite-reconstructed.jpg",
  },
];

export default function SatelliteAIPage() {
  return (
    <main className="min-h-screen bg-[#07090d] text-white">
      <nav className="mx-auto flex max-w-7xl items-center justify-between border-b border-white/10 px-6 py-6">
        <Link
          href="/"
          className="text-sm font-bold tracking-wider text-white"
        >
          SALEEK.
        </Link>
        <Link
          href="/#projects"
          className="rounded-full border border-white/15 px-5 py-2 text-sm text-gray-300 transition hover:border-cyan-400 hover:text-cyan-300"
        >
          ← Back to portfolio
        </Link>
      </nav>

      <section className="mx-auto max-w-7xl px-6 pb-24 pt-24">
        <p className="mb-6 text-xs font-bold uppercase tracking-[0.3em] text-cyan-400">
          Featured project / Artificial Intelligence
        </p>

        <div className="grid gap-14 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <div>
            <h1 className="max-w-4xl text-5xl font-bold leading-[1.08] tracking-tight md:text-7xl">
              Satellite AI —
              <span className="block text-cyan-400">Cloud Removal.</span>
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-8 text-gray-400">
              An AI and image-processing project focused on identifying
              cloud-covered regions in satellite imagery, generating cloud
              masks and reconstructing affected areas.
            </p>
            <div className="mt-9 flex flex-wrap gap-4">
              <a
                href="https://github.com/saleekali/satellite-ai-cloud-removal"
                target="_blank"
                rel="noreferrer"
                className="rounded-full bg-cyan-400 px-6 py-3 text-sm font-bold text-black transition hover:bg-cyan-300"
              >
                View on GitHub ↗
              </a>
              <a
                href="#project-results"
                className="rounded-full border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:border-cyan-400"
              >
                Explore results ↓
              </a>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#0d111b] p-7">
            <p className="text-xs uppercase tracking-widest text-gray-500">
              Project snapshot
            </p>
            <div className="mt-6 space-y-5">
              <div>
                <p className="text-sm text-gray-500">Domain</p>
                <p className="mt-1 font-semibold">AI / Computer Vision</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Core focus</p>
                <p className="mt-1 font-semibold">Satellite Image Processing</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Backend</p>
                <p className="mt-1 font-semibold">FastAPI</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Role</p>
                <p className="mt-1 font-semibold">AI/ML Engineering</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b0e14]">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              01 / The challenge
            </p>
            <h2 className="text-3xl font-bold md:text-4xl">
              When clouds hide the data.
            </h2>
          </div>
          <div className="space-y-5 text-base leading-8 text-gray-400">
            <p>
              Clouds can obscure important surface information in satellite
              imagery, making visual interpretation and downstream analysis
              more difficult.
            </p>
            <p>
              This project explores an image-processing workflow to identify
              cloud-covered areas and reconstruct masked regions, helping make
              satellite images easier to inspect.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
          02 / The approach
        </p>
        <h2 className="text-3xl font-bold md:text-5xl">
          From raw imagery to processed output.
        </h2>
        <p className="mt-5 max-w-2xl leading-8 text-gray-400">
          The workflow combines image preparation, cloud-mask generation and
          reconstruction in a structured processing pipeline.
        </p>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {workflow.map((step) => (
            <article
              key={step.number}
              className="rounded-2xl border border-white/10 bg-[#0d111b] p-7 transition hover:-translate-y-1 hover:border-cyan-400/40"
            >
              <p className="text-3xl font-bold text-cyan-400">
                {step.number}
              </p>
              <h3 className="mt-8 text-xl font-bold">{step.title}</h3>
              <p className="mt-4 text-sm leading-7 text-gray-400">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section
        id="project-results"
        className="border-y border-white/10 bg-[#0b0e14] py-24"
      >
        <div className="mx-auto max-w-7xl px-6">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            03 / Visual results
          </p>
          <h2 className="text-3xl font-bold md:text-5xl">
            See the processing workflow.
          </h2>
          <p className="mt-5 max-w-2xl leading-8 text-gray-400">
            A visual comparison of the input image, detected cloud regions
            and reconstructed output.
          </p>

          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            {results.map((result) => (
              <article
                key={result.title}
                className="overflow-hidden rounded-2xl border border-white/10 bg-[#10141e]"
              >
                <div className="relative aspect-[4/3] bg-[#080b12]">
                  <Image
                    src={result.image}
                    alt={result.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 33vw"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-bold">{result.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-gray-400">
                    {result.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="grid gap-14 lg:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              04 / Technology
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">
              Tools behind the project.
            </h2>
            <p className="mt-5 leading-8 text-gray-400">
              Technologies used to handle satellite imagery, image
              processing and application development.
            </p>
          </div>

          <div className="flex flex-wrap content-start gap-3">
            {technologies.map((technology) => (
              <span
                key={technology}
                className="rounded-xl border border-white/10 bg-[#0d111b] px-5 py-3 text-sm text-gray-300"
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-[#0b0e14] py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 md:grid-cols-2">
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
              05 / What I explored
            </p>
            <h2 className="text-3xl font-bold md:text-5xl">
              Engineering with practical impact.
            </h2>
          </div>
          <ul className="space-y-5 text-gray-400">
            <li className="border-b border-white/10 pb-5">
              Working with geospatial and satellite image data.
            </li>
            <li className="border-b border-white/10 pb-5">
              Creating masks to identify cloud-obscured regions.
            </li>
            <li className="border-b border-white/10 pb-5">
              Exploring image reconstruction using OpenCV.
            </li>
            <li className="border-b border-white/10 pb-5">
              Building an API-based workflow with FastAPI.
            </li>
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="rounded-3xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/10 to-[#101522] px-8 py-16 text-center md:px-16">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-cyan-400">
            Explore the implementation
          </p>
          <h2 className="mt-5 text-3xl font-bold md:text-5xl">
            Interested in the technical details?
          </h2>
          <p className="mx-auto mt-5 max-w-2xl leading-8 text-gray-400">
            Explore the source code and implementation of the Satellite AI
            Cloud Removal project.
          </p>
          <a
            href="https://github.com/saleekali/satellite-ai-cloud-removal"
            target="_blank"
            rel="noreferrer"
            className="mt-9 inline-flex rounded-full bg-cyan-400 px-7 py-4 text-sm font-bold text-black transition hover:bg-cyan-300"
          >
            Explore GitHub repository ↗
          </a>
          <div>
            <Link
              href="/"
              className="mt-8 inline-block text-sm text-gray-400 transition hover:text-cyan-300"
            >
              ← Return to homepage
            </Link>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-gray-600">
        © 2026 Saleek Ali Vallikkad. Built with Next.js.
      </footer>
    </main>
  );
}
