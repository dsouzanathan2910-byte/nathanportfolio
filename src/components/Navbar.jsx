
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

  const closeMenu = () => setMenuOpen(false)

  return (
    <header className="fixed top-0 left-0 z-50 w-full border-b border-white/[0.06] bg-[#080a08]/90 backdrop-blur-xl">

      <nav className="navbar mx-auto min-h-24 max-w-7xl px-6 lg:px-12">

        {/* Navbar Start */}
        <div className="navbar-start">
          <a
            href="#home"
            onClick={closeMenu}
            className="font-heading text-2xl font-bold tracking-tight text-white"
          >
            N<span className="text-accent">.</span>
          </a>
        </div>

        {/* Navbar Center */}
        <div className="navbar-center hidden md:flex">
          <ul className="menu menu-horizontal items-center gap-3 px-1">

            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="rounded-full px-5 py-3 text-sm text-white/60 transition-colors duration-300 hover:bg-white/[0.05] hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}

          </ul>
        </div>

        {/* Navbar End */}
        <div className="navbar-end gap-3">

          <a
            href="#contact"
            className="btn hidden h-12 min-h-12 rounded-full border border-accent/40 bg-transparent px-6 text-sm font-semibold text-accent shadow-none transition-all duration-300 hover:border-accent hover:bg-accent hover:text-[#080a08] md:inline-flex"
          >
            Let's Talk ↗
          </a>

          {/* Mobile Menu Button */}
          <button
            type="button"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(!menuOpen)}
            className="btn btn-square btn-ghost border border-white/10 text-xl text-white hover:border-accent hover:bg-white/[0.05] hover:text-accent md:hidden"
          >
            {menuOpen ? '✕' : '☰'}
          </button>

        </div>
      </nav>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="border-t border-white/[0.06] bg-[#080a08] px-6 py-8 md:hidden">

          <ul className="menu w-full gap-2 p-0">

            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={closeMenu}
                  className="rounded-xl px-5 py-4 text-base text-white/70 hover:bg-white/[0.05] hover:text-accent"
                >
                  {link.label}
                </a>
              </li>
            ))}

            <li className="mt-3">
              <a
                href="#contact"
                onClick={closeMenu}
                className="rounded-xl bg-accent px-5 py-4 text-center font-semibold text-[#080a08] hover:bg-accent hover:text-[#080a08]"
              >
                Let's Talk ↗
              </a>
            </li>

          </ul>
        </div>
      )}

    </header>
  )
}

export default Navbar
