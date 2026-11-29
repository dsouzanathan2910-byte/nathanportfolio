
import { useState } from 'react'

const projects = [
  {
    id: 1,
    name: 'VERTEX',
    category: 'Web Applications',
    type: 'PERSONAL WORKSPACE',
    description:
      'A personal productivity workspace designed to bring tasks, notes, profiles and everyday tools together in one unified environment.',
    technologies: ['React', 'Tailwind CSS', 'JavaScript'],
    number: '01',
    visual: 'from-[#16251b] to-[#080a08]',
    image: 'https://www.kodevio.com/_next/image?q=75&url=%2Fimage%2Fservices%2Fweb-dev.png&w=3840',
    alt: 'Dark futuristic computer workspace',
  },
  {
    id: 2,
    name: 'OrbitWatch',
    category: 'Dashboards',
    type: 'SPACE TECHNOLOGY',
    description:
      'A futuristic satellite mission-control dashboard featuring a space-inspired interface, mission information and data visualizations.',
    technologies: ['Next.js', 'TypeScript', 'Supabase', 'Recharts'],
    number: '02',
    visual: 'from-[#14202d] to-[#080a08]',
    image: 'https://semicondesign.com/frontend/assets/img/slider/slider3.jpg',
    alt: 'Satellite orbiting above Earth',
  },
  {
    id: 3,
    name: 'Learnix AI',
    category: 'AI Projects',
    type: 'EDTECH PLATFORM',
    description:
      'An AI-powered learning platform designed to help students interact with study materials and generate useful learning resources.',
    technologies: ['Next.js', 'React', 'Groq API', 'Tailwind CSS'],
    number: '03',
    visual: 'from-[#252018] to-[#080a08]',
    image: 'https://images.ctfassets.net/zlnfaxb2lcqx/qHcCKDqgJzlyUUkEtopPD/1ee488629f8c36b941a65bc2c72f752f/Wissenschaft_in_der_Pflegepraxis__WiPP_.jpg',
    alt: 'Student studying with a laptop and books',
  },
  {
    id: 4,
    name: 'DermaWizard',
    category: 'AI Projects',
    type: 'AI SKINCARE PLATFORM',
    description:
      'An AI-powered skincare experience with a magical, Harry Potter-inspired interface and interactive user journey.',
    technologies: ['React', 'JavaScript', 'Groq API'],
    number: '04',
    visual: 'from-[#251b28] to-[#080a08]',
    image: 'https://shop.elife.clinic/cdn/shop/files/Clinical_Skin_Vitamin_C_Pro-Collagen_Serum_3.webp?v=1776336583',
    alt: 'Clinical skincare serum product display',
  },
]

const filters = [
  'All',
  'Web Applications',
  'Dashboards',
  'AI Projects',
]

function Projects() {
  const [activeFilter, setActiveFilter] = useState('All')

  const filteredProjects =
    activeFilter === 'All'
      ? projects
      : projects.filter(
          (project) => project.category === activeFilter
        )

  return (
    <section id="projects" className="px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-16">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            03 / Selected Work
          </p>

          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <h2 className="max-w-3xl font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
              Things I've
              <span className="text-accent"> built.</span>
            </h2>

            <p className="max-w-md text-base leading-8 text-white/50">
              A selection of projects that reflect my interest
              in development, design and experimenting with technology.
            </p>
          </div>
        </div>

        {/* DaisyUI Filter Buttons */}

        <div className="mb-14 flex flex-wrap gap-3">
          {filters.map((filter) => (
            <button
              key={filter}
              type="button"
              onClick={() => setActiveFilter(filter)}
              aria-pressed={activeFilter === filter}
              className={`btn h-12 min-h-12 rounded-full border px-6 text-sm font-medium shadow-none transition-all duration-300 ${
                activeFilter === filter
                  ? 'border-accent bg-accent text-[#080a08] hover:border-accent hover:bg-accent/90'
                  : 'border-white/10 bg-transparent text-white/60 hover:border-accent/50 hover:bg-transparent hover:text-accent'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* DaisyUI Project Cards */}

        <div className="grid gap-8 md:grid-cols-2">

          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="card group overflow-hidden rounded-3xl border border-white/10 bg-card-bg shadow-none transition-all duration-500 hover:-translate-y-2 hover:border-accent/40"
            >

              {/* DaisyUI Figure */}

              <figure
                className={`relative aspect-[16/9] overflow-hidden bg-gradient-to-br ${project.visual}`}
              >
                <img
                  src={project.image}
                  alt={project.alt}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  onError={(event) => {
                    event.currentTarget.style.display = 'none'
                  }}
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/25" />

                {/* DaisyUI Badge */}

                <div className="absolute left-7 top-7">
                  <span className="badge badge-outline h-auto rounded-full border-white/20 bg-black/40 px-4 py-3 text-[10px] font-semibold tracking-[0.2em] text-white/80 backdrop-blur-sm">
                    {project.type}
                  </span>
                </div>

                <span className="absolute bottom-7 right-8 font-heading text-sm tracking-widest text-white/70">
                  PROJECT / {project.number}
                </span>
              </figure>

              {/* DaisyUI Card Body */}

              <div className="card-body gap-7 p-7 sm:p-10">

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="card-title font-heading text-3xl font-bold transition-colors group-hover:text-accent">
                      {project.name}
                    </h3>

                    <span className="text-sm text-white/30">
                      {project.number}
                    </span>
                  </div>

                  <p className="min-h-20 text-sm leading-8 text-white/50 sm:text-base">
                    {project.description}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 border-t border-white/10 pt-7">

                  {project.technologies.map((technology) => (
                    <span
                      key={technology}
                      className="badge badge-ghost h-auto rounded-lg bg-white/[0.04] px-4 py-3 text-xs text-white/60"
                    >
                      {technology}
                    </span>
                  ))}

                </div>
              </div>
            </article>
          ))}

        </div>

        {/* Bottom Note */}

        <div className="mt-16 border-t border-white/10 pt-8">
          <p className="text-sm leading-7 text-white/40">
            Each project represents an opportunity to learn,
            experiment and build something meaningful.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Projects
