import { useState, useEffect } from 'react'

const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#sobre', label: 'Sobre' },
  { href: '#trabalhos', label: 'Trabalhos' },
  { href: '#produtos', label: 'Produtos' },
  { href: '#processo', label: 'Processo' },
  { href: '#contacto', label: 'Contacto' },
]

export default function Navbar({ isScrolled, activeSection }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  // Bloquear scroll quando menu está aberto
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isMobileMenuOpen])

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white shadow-md'
            : 'bg-craft-cream/70 backdrop-blur-sm'
        }`}
      >
        <nav className="container-custom section-padding !py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#inicio" className="group z-50">
              <span className="font-display text-2xl font-bold text-craft-dark">
                Arts&Crafts
              </span>
            </a>

            {/* Desktop Navigation */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className={`text-base font-medium transition-colors ${
                      activeSection === link.href.slice(1)
                        ? 'text-craft-accent font-semibold'
                        : 'text-craft-dark hover:text-craft-accent'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            {/* CTA Button */}
            <a
              href="#contacto"
              className="hidden md:inline-flex btn-primary"
            >
              Pedir Orçamento
            </a>

            {/* Hamburger Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden relative z-50 w-10 h-10 flex flex-col items-center justify-center gap-1.5"
              aria-label="Menu"
            >
              <span className={`w-6 h-0.5 bg-craft-dark transition-all duration-300 ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
              <span className={`w-6 h-0.5 bg-craft-dark transition-all duration-300 ${isMobileMenuOpen ? 'opacity-0 scale-0' : ''}`} />
              <span className={`w-6 h-0.5 bg-craft-dark transition-all duration-300 ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
            </button>
          </div>
        </nav>
      </header>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-black/50 z-40 md:hidden transition-opacity duration-300 ${
          isMobileMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
        }`}
        onClick={() => setIsMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div 
        className={`fixed top-0 right-0 h-full w-[280px] bg-white z-40 md:hidden transform transition-transform duration-300 ease-out shadow-2xl ${
          isMobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="pt-24 px-6">
          <ul className="space-y-1">
            {navLinks.map((link, index) => (
              <li 
                key={link.href}
                style={{ 
                  transitionDelay: isMobileMenuOpen ? `${index * 50}ms` : '0ms'
                }}
                className={`transform transition-all duration-300 ${
                  isMobileMenuOpen ? 'translate-x-0 opacity-100' : 'translate-x-4 opacity-0'
                }`}
              >
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className={`block py-3 px-4 rounded-lg text-lg font-medium transition-colors ${
                    activeSection === link.href.slice(1)
                      ? 'text-craft-accent bg-craft-accent/10'
                      : 'text-craft-dark hover:bg-wood-50 hover:text-craft-accent'
                  }`}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <div 
            className={`mt-8 transform transition-all duration-300 ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? '300ms' : '0ms' }}
          >
            <a
              href="#contacto"
              onClick={() => setIsMobileMenuOpen(false)}
              className="btn-primary w-full text-center justify-center"
            >
              Pedir Orçamento
            </a>
          </div>

          {/* Redes Sociais no Menu Mobile */}
          <div 
            className={`mt-8 pt-8 border-t border-wood-100 transform transition-all duration-300 ${
              isMobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
            }`}
            style={{ transitionDelay: isMobileMenuOpen ? '350ms' : '0ms' }}
          >
            <p className="text-sm text-wood-500 mb-4">Siga-nos</p>
            <div className="flex gap-3">
              <a href="https://facebook.com/hb7rt" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-wood-100 rounded-lg flex items-center justify-center text-wood-600 hover:bg-craft-accent hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.77,7.46H14.5v-1.9c0-.9.6-1.1,1-1.1h3V.5h-4.33C10.24.5,9.5,3.44,9.5,5.32v2.15h-3v4h3v12h5v-12h3.85l.42-4Z"/></svg>
              </a>
              <a href="https://instagram.com/artsecrafts_portugal" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-wood-100 rounded-lg flex items-center justify-center text-wood-600 hover:bg-craft-accent hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12,2.16c3.2,0,3.58,0,4.85.07,3.25.15,4.77,1.69,4.92,4.92.06,1.27.07,1.65.07,4.85s0,3.58-.07,4.85c-.15,3.23-1.66,4.77-4.92,4.92-1.27.06-1.65.07-4.85.07s-3.58,0-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s0-3.58.07-4.85C2.38,3.92,3.9,2.38,7.15,2.23,8.42,2.18,8.8,2.16,12,2.16ZM12,0C8.74,0,8.33,0,7.05.07c-4.27.2-6.78,2.71-7,7C0,8.33,0,8.74,0,12s0,3.67.07,4.95c.2,4.27,2.71,6.78,7,7C8.33,24,8.74,24,12,24s3.67,0,4.95-.07c4.27-.2,6.78-2.71,7-7C24,15.67,24,15.26,24,12s0-3.67-.07-4.95c-.2-4.27-2.71-6.78-7-7C15.67,0,15.26,0,12,0Zm0,5.84A6.16,6.16,0,1,0,18.16,12,6.16,6.16,0,0,0,12,5.84ZM12,16a4,4,0,1,1,4-4A4,4,0,0,1,12,16ZM18.41,4.15a1.44,1.44,0,1,0,1.44,1.44A1.44,1.44,0,0,0,18.41,4.15Z"/></svg>
              </a>
              <a href="https://tiktok.com/@artsecrafts_portugal" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-wood-100 rounded-lg flex items-center justify-center text-wood-600 hover:bg-craft-accent hover:text-white transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
