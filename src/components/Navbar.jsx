import { useState } from 'react'
import { Menu, X } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  const closeMenu = () => setIsMobileMenuOpen(false)

  return (
    <header className="sticky top-0 z-50 border-b border-brand-dark/10 bg-white/95 backdrop-blur-lg">
      <div className="section-container flex h-20 items-center justify-between">
        <a href="#home" className="text-xl font-semibold tracking-tight text-brand-dark">
          SME <span className="text-brand-teal">Advice</span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-brand-dark/80 transition hover:text-brand-teal"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-6 md:flex">
          <a href="tel:+919811659921" className="text-sm font-semibold text-brand-dark/80 transition hover:text-brand-teal">
            +91 9811659921
          </a>
          <a
            href="#contact"
            className="rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-0.5 hover:bg-brand-dark"
          >
            Contact us
          </a>
        </div>

        <button
          type="button"
          aria-label="Toggle navigation menu"
          aria-expanded={isMobileMenuOpen}
          className="inline-flex rounded-lg border border-brand-dark/15 p-2 text-brand-dark md:hidden"
          onClick={() => setIsMobileMenuOpen((prev) => !prev)}
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="border-t border-brand-dark/10 bg-white md:hidden">
          <nav className="section-container flex flex-col gap-1 py-4">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={closeMenu}
                className="rounded-lg px-3 py-2 text-sm font-medium text-brand-dark/85 transition hover:bg-brand-apricot/40 hover:text-brand-teal"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              onClick={closeMenu}
              className="mt-2 inline-flex justify-center rounded-full bg-brand-teal px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-dark"
            >
              Contact us
            </a>
            <a
              href="tel:+919811659921"
              onClick={closeMenu}
              className="rounded-lg px-3 py-2 text-center text-sm font-medium text-brand-dark/85 transition hover:bg-brand-apricot/40"
            >
              +91 9811659921
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}

export default Navbar
