
const education = [
  {
    period: '2023 — 2026',
    degree: 'Bachelor of Science in Information Technology',
    institution: 'University of Mumbai',
    description:
      'Studied information technology, programming, software development and computer science fundamentals.',
    status: 'COMPLETED',
  },
]

const experience = [
  {
    period: '2026 — PRESENT',
    role: 'Independent Web Developer',
    organization: 'Personal & Freelance Projects',
    description:
      'Designing and developing web applications, exploring modern frontend technologies and building digital products.',
    status: 'ONGOING',
  },
]

function Education() {
  return (
    <section id="education" className="px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="mb-16">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            04 / My Journey
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Education &
            <span className="text-accent"> Experience.</span>
          </h2>

          <p className="mt-7 max-w-xl text-base leading-8 text-white/50">
            My academic background and journey into the world
            of technology and development.
          </p>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20">

          {/* Education */}

          <div>
            <h3 className="mb-10 font-heading text-2xl font-semibold">
              Education
            </h3>

            <div className="space-y-6">
              {education.map((item) => (
                <article
                  key={item.degree}
                  className="rounded-3xl border border-white/10 bg-card-bg p-8 transition-colors hover:border-accent/40 sm:p-10"
                >
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-sm font-medium text-accent">
                      {item.period}
                    </span>

                    <span className="rounded-full border border-accent/20 px-4 py-2 text-[10px] tracking-widest text-accent">
                      {item.status}
                    </span>
                  </div>

                  <h4 className="font-heading text-2xl font-semibold leading-snug">
                    {item.degree}
                  </h4>

                  <p className="mt-4 text-base text-white/60">
                    {item.institution}
                  </p>

                  <p className="mt-6 text-sm leading-8 text-white/40">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

          {/* Experience */}

          <div>
            <h3 className="mb-10 font-heading text-2xl font-semibold">
              Experience
            </h3>

            <div className="space-y-6">
              {experience.map((item) => (
                <article
                  key={item.role}
                  className="rounded-3xl border border-white/10 bg-card-bg p-8 transition-colors hover:border-accent/40 sm:p-10"
                >
                  <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
                    <span className="text-sm font-medium text-accent">
                      {item.period}
                    </span>

                    <span className="rounded-full border border-white/10 px-4 py-2 text-[10px] tracking-widest text-white/50">
                      {item.status}
                    </span>
                  </div>

                  <h4 className="font-heading text-2xl font-semibold leading-snug">
                    {item.role}
                  </h4>

                  <p className="mt-4 text-base text-white/60">
                    {item.organization}
                  </p>

                  <p className="mt-6 text-sm leading-8 text-white/40">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Education
