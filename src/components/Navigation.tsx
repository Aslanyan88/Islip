'use client'

import { useState, useEffect } from 'react'
import { Menu, X, Phone } from 'lucide-react'

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [logoError, setLogoError] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])
  
  // Prevent background scroll when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      const prev = document.body.style.overflow
      document.body.style.overflow = 'hidden'
      return () => {
        document.body.style.overflow = prev
      }
    }
  }, [isOpen])

  // Allow closing the menu with Escape key
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsOpen(false)
    }
    if (isOpen) {
      document.addEventListener('keydown', onKeyDown)
    }
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [isOpen])

  const navItems = [
    { href: '#home', label: 'Home' },
    { href: '#about', label: 'About' },
    { href: '#services', label: 'Services' },
    { href: '#team', label: 'Team' },
    { href: '#testimonials', label: 'Testimonials' },
    { href: '#resources', label: 'Resources' },
    { href: '#contact', label: 'Contact' },
  ]

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
  const navEl = document.querySelector('nav') as HTMLElement | null
  const offset = navEl?.offsetHeight ?? 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      })
    }
    setIsOpen(false)
  }

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${
      isScrolled 
        ? 'bg-bg-header/95 backdrop-blur-md shadow-sm border-b border-border-light' 
        : 'bg-transparent'
    }`}>
      <div className="container-custom">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex-shrink-0">
            {logoError ? (
              <button
                onClick={() => scrollToSection('#home')}
                className="text-2xl font-bold text-text-primary hover:text-text-secondary transition-colors"
                aria-label="Go to top"
              >
                Islip + Company <span className="font-normal">CPAs</span>
              </button>
            ) : (
              <button
                onClick={() => scrollToSection('#home')}
                className="flex items-center" aria-label="Go to top"
              >
        <div className="h-14 w-14 rounded-full bg-white/90 border border-gray-200 shadow-sm flex items-center justify-center overflow-hidden">
                  <picture>
                    <source srcSet="/logo.png" type="image/png" />
                    <img
                      src="/logo.png"
                      alt="Islip + Company CPAs"
          className="h-12 w-12 object-contain rounded-full"
                      onError={() => setLogoError(true)}
                    />
                  </picture>
                </div>
              </button>
            )}
          </div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-8">
            {navItems.map((item) => (
              <button
                key={item.href}
                onClick={() => scrollToSection(item.href)}
                className="text-text-secondary hover:text-text-primary font-medium transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-text-primary transition-all group-hover:w-full"></span>
              </button>
            ))}
            <a
              href="tel:9164881900"
              className="btn btn-primary flex items-center gap-2"
            >
              <Phone size={16} />
              Free Consultation
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              aria-expanded={isOpen}
              aria-controls="mobile-menu"
              aria-label={isOpen ? 'Close menu' : 'Open menu'}
              className="relative z-[60] text-text-secondary hover:text-text-primary transition-colors p-2"
            >
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {isOpen && (
          <div
            className="lg:hidden fixed inset-0 top-0 bg-bg-header/95 backdrop-blur-md border-t border-border-light z-40"
            onClick={() => setIsOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-menu-title"
          >
            {/* Close button inside overlay */}
            <button
              onClick={() => setIsOpen(false)}
              className="absolute right-4 top-4 p-2 text-text-secondary hover:text-text-primary"
              aria-label="Close menu"
            >
              <X size={24} />
            </button>

            <div
              id="mobile-menu"
              className="pt-20 px-6 pb-8 space-y-4 h-full overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="block w-full text-left text-text-secondary hover:text-text-primary font-medium py-3 transition-colors text-lg"
                >
                  {item.label}
                </button>
              ))}
              <a
                href="tel:9164881900"
                className="btn btn-primary w-full flex items-center justify-center gap-2 mt-6 py-3 text-base"
              >
                <Phone size={16} />
                Free Consultation
              </a>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}