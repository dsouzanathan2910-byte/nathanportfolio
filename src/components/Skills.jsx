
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

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">

          {skillGroups.map((group, index) => (
            <div
              key={group.title}
              className="rounded-3xl border border-white/10 bg-card-bg p-8 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40 sm:p-10"
            >
              <p className="mb-8 text-sm tracking-widest text-accent">
                0{index + 1}
              </p>

              <h3 className="font-heading text-2xl font-semibold">
                {group.title}
              </h3>

              <p className="mt-4 min-h-14 text-sm leading-7 text-white/40">
                {group.description}
              </p>

              <div className="my-8 h-px bg-white/10" />

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-white/10 px-4 py-2.5 text-sm text-white/70 transition-colors hover:border-accent/50 hover:text-accent"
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
  )
}

export default Skills
