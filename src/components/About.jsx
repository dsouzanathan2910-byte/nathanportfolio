
function About() {
  const stats = [
    { number: '04+', label: 'Featured Projects' },
    { number: '∞', label: 'Ideas to Explore' },
    { number: 'Web', label: 'Development Focus' },
    { number: '2026', label: 'Portfolio Edition' },
  ]

  return (
    <section id="about" className="px-6 py-32 lg:px-12">
      <div className="mx-auto max-w-7xl">

        {/* Section Heading */}

        <div className="mb-16">
          <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-accent">
            01 / About Me
          </p>

          <h2 className="font-heading text-4xl font-bold leading-tight sm:text-5xl lg:text-6xl">
            A little about
            <span className="text-accent"> who I am.</span>
          </h2>
        </div>

        <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">

          {/* About Text */}

          <div className="space-y-8">
            <p className="text-xl leading-relaxed text-white/80 sm:text-2xl">
              I'm Nathan Dsouza, a developer who enjoys turning
              ideas into meaningful digital experiences.
            </p>

            <p className="text-base leading-8 text-white/50">
              My interest lies in web development, problem-solving
              and creating applications that combine functionality
              with thoughtful design.
            </p>

            <p className="text-base leading-8 text-white/50">
              From building productivity platforms to experimenting
              with AI-powered applications, I enjoy exploring new
              technologies and continuously improving my development skills.
            </p>

            <p className="text-base leading-8 text-white/50">
              I'm currently looking forward to opportunities where
              I can contribute, collaborate and grow as a developer.
            </p>
          </div>

          {/* DaisyUI Cards */}

          <div className="grid grid-cols-2 gap-5">

            {stats.map((item) => (
              <div
                key={item.label}
                className="card rounded-2xl border border-white/10 bg-card-bg shadow-none transition-all duration-300 hover:border-accent/40"
              >
                <div className="card-body min-h-44 justify-between p-7 sm:p-9">

                  <h3 className="card-title font-heading text-4xl font-bold text-accent sm:text-5xl">
                    {item.number}
                  </h3>

                  <p className="text-sm leading-relaxed text-white/50">
                    {item.label}
                  </p>

                </div>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  )
}

export default About
