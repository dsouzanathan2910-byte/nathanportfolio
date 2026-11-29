
function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden px-6 pb-20 pt-36 lg:px-12"
    >
      <div className="mx-auto grid w-full max-w-7xl items-center gap-20 lg:grid-cols-[1.15fr_0.85fr]">

        {/* Introduction */}

        <div className="space-y-10">

          <div className="inline-flex items-center gap-3 rounded-full border border-white/10 px-5 py-3">
            <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
            <span className="text-xs font-medium tracking-[0.15em] text-white/60">
              AVAILABLE FOR OPPORTUNITIES
            </span>
          </div>

          <div className="space-y-6">
            <p className="text-lg font-medium text-accent">
              Hello, I'm Nathan Dsouza.
            </p>

            <h1 className="font-heading text-6xl font-bold leading-[1.08] tracking-tight sm:text-7xl lg:text-8xl">
              Turning
              <br />
              ideas into
              <br />
              <span className="text-accent">digital</span>
              <br />
              experiences.
            </h1>
          </div>

          <p className="max-w-lg text-base leading-8 text-white/50 sm:text-lg">
            I'm a developer passionate about building thoughtful,
            functional and visually engaging digital experiences.
            I enjoy bringing ideas to life through code and creativity.
          </p>

          <div className="flex flex-wrap items-center gap-5 pt-2">
            <a
              href="#projects"
              className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-accent px-8 py-4 text-sm font-bold text-[#080a08] transition-all duration-300 hover:scale-[1.03] hover:bg-[#c9ff83]"
            >
              Explore My Work
              <span className="text-lg">↗</span>
            </a>

            <a
              href="#contact"
              className="inline-flex min-h-14 items-center justify-center rounded-full border border-white/15 px-8 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-accent hover:text-accent"
            >
              Get In Touch
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-8 border-t border-white/10 pt-8">
            <a
              href="https://github.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/50 transition-colors hover:text-accent"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/"
              target="_blank"
              rel="noreferrer"
              className="text-sm text-white/50 transition-colors hover:text-accent"
            >
              LinkedIn ↗
            </a>

            <a
              href="mailto:your-email@example.com"
              className="text-sm text-white/50 transition-colors hover:text-accent"
            >
              Email ↗
            </a>
          </div>
        </div>

        {/* Profile photograph */}

        <div className="relative mx-auto w-full max-w-[460px]">

          {/* Outer accent frame */}

          <div className="absolute -inset-5 rounded-full border border-accent/20" />

          {/* Profile image */}

          <div className="relative aspect-square overflow-hidden rounded-full border border-white/15 bg-[#121610] shadow-[0_0_80px_rgba(182,255,92,0.08)]">

            <img
              src="/profile.jpg"
              alt="Nathan Dsouza"
              className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
            />

          </div>

          {/* Image label */}

          <div className="absolute bottom-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-white/10 bg-[#080a08]/90 px-7 py-4 shadow-2xl backdrop-blur-md">
            <p className="font-heading text-sm font-semibold tracking-widest text-white">
              NATHAN <span className="text-accent">DSOUZA</span>
            </p>
          </div>

          {/* Focus card */}

          <div className="absolute -bottom-8 -right-4 rounded-2xl border border-white/10 bg-[#151a12] px-6 py-4 shadow-2xl sm:-right-8">
            <p className="text-xs tracking-wider text-white/40">
              FOCUSED ON
            </p>
            <p className="mt-1 font-heading text-sm font-semibold text-accent">
              Development & Design
            </p>
          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero
