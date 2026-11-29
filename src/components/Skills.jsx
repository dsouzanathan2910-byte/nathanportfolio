
const skillGroups = [
  {
    title: 'Frontend Development',
    description: 'Building responsive and interactive interfaces.',
    skills: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Next.js', 'Tailwind CSS'],
  },
  {
    title: 'Backend & Database',
    description: 'Working with application logic and data.',
    skills: ['Python', 'Supabase', 'REST APIs'],
  },
  {
    title: 'Tools & Technologies',
    description: 'Tools used throughout my development workflow.',
    skills: ['Git', 'GitHub', 'VS Code', 'Vercel', 'AI APIs'],
  },
]

function Skills() {
  return (
    <section id="skills" className="px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-16 max-w-2xl">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            02 / My Skills
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            Technologies I
            <span className="text-accent"> work with.</span>
          </h2>

          <p className="mt-7 text-base leading-8 text-white/50">
            A collection of technologies and tools I've explored
            and worked with while building digital products.
          </p>
        </div>

        {/* DaisyUI Card Components */}

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="card rounded-3xl border border-white/10 bg-card-bg shadow-none transition-all duration-300 hover:-translate-y-1 hover:border-accent/40"
            >
              <div className="card-body p-8 sm:p-10">

                <p className="text-sm tracking-widest text-accent">
                  0{index + 1}
                </p>

                <h3 className="card-title mt-3 font-heading text-2xl font-semibold text-white">
                  {group.title}
                </h3>

                <p className="mt-2 min-h-14 text-sm leading-7 text-white/40">
                  {group.description}
                </p>

                <div className="divider my-2 before:bg-white/10 after:bg-white/10" />

                {/* DaisyUI Badge Components */}

                <div className="flex flex-wrap gap-3">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="badge badge-outline h-auto rounded-full border-white/15 px-4 py-3 text-sm text-white/70 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      {skill}
                    </span>
                  ))}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default Skills
