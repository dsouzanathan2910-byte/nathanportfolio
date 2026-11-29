
import { useEffect, useState } from 'react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Education', href: '#education' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }

    window.addEventListener('keydown', handleEscape)

    return () => window.removeEventListener('keydown', handleEscape)
  }, [])

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/[0.06] bg-[#080a08]/90 backdrop-blur-xl">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-6 lg:px-12">

        <a
          href="#home"
          className="font-heading text-2xl font-bold tracking-tight"
          onClick={() => setMenuOpen(false)}
        >
          N<span className="text-accent">.</span>
        </a>

        <div className="hidden items-center gap-10 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm text-white/60 transition-colors duration-300 hover:text-accent"
            >
              {link.label}
            </a>
          ))}
        </div>

        <a
          href="#contact"
          className="hidden rounded-full border border-accent/40 px-6 py-3 text-sm font-semibold text-accent transition-all duration-300 hover:bg-accent hover:text-[#080a08] md:inline-flex"
        >
          Let's Talk <span className="ml-2">↗</span>
        </a>

        <button
          type="button"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 text-xl text-white transition-colors hover:border-accent hover:text-accent md:hidden"
        >
          {menuOpen ? '✕' : '☰'}
        </button>
      </nav>

      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#080a08] px-6 py-8 md:hidden">
          <div className="mx-auto flex max-w-7xl flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-xl px-5 py-4 text-base text-white/70 transition-colors hover:bg-white/[0.05] hover:text-accent"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-4 rounded-xl bg-accent px-5 py-4 text-center font-semibold text-[#080a08]"
            >
              Let's Talk ↗
            </a>
          </div>
        </div>
      )}
    </header>
  )
}

export default Navbar
