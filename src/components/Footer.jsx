
import { ArrowUpRight, ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="border-t border-white/10 px-6 py-12 lg:px-12">
      <div className="mx-auto max-w-7xl">

        <div className="flex flex-col justify-between gap-10 md:flex-row md:items-center">

          {/* Brand */}

          <div className="space-y-3">
            <a
              href="#home"
              className="inline-block font-heading text-3xl font-bold"
            >
              Nathan<span className="text-accent">.</span>
            </a>

            <p className="text-sm text-white/40">
              Building ideas into digital experiences.
            </p>
          </div>

          {/* DaisyUI Social Links */}

          <div className="flex flex-wrap gap-x-8 gap-y-5">

            <a
              href="https://github.com/dsouzanathan2910-byte"
              target="_blank"
              rel="noreferrer"
              className="link link-hover inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-accent"
            >
              GH GitHub <ArrowUpRight size={14} />
            </a>

            <a
              href="https://www.linkedin.com/in/nathan-d-souza-556443289/"
              target="_blank"
              rel="noreferrer"
              className="link link-hover inline-flex items-center gap-2 text-sm font-medium text-white/50 transition-colors hover:text-accent"
            >
              in LinkedIn <ArrowUpRight size={14} />
            </a>

          </div>

          {/* DaisyUI Back To Top Button */}

          <a
            href="#home"
            aria-label="Back to top"
            className="btn btn-circle h-12 min-h-12 w-12 border border-white/10 bg-transparent text-white/60 shadow-none transition-colors hover:border-accent hover:bg-transparent hover:text-accent"
          >
            <ArrowUp size={20} />
          </a>

        </div>

        {/* Copyright */}

        <div className="mt-12 flex flex-col justify-between gap-4 border-t border-white/10 pt-8 sm:flex-row sm:items-center">

          <p className="text-xs text-white/30">
            © 2026 Nathan Dsouza. All rights reserved.
          </p>

          <p className="text-xs text-white/30">
            Designed & Built with passion.
          </p>

        </div>

      </div>
    </footer>
  )
}

export default Footer
