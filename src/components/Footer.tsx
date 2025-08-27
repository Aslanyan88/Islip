'use client'

import { MapPin, Phone, Mail, ArrowUp, Facebook, Linkedin, Instagram } from 'lucide-react'

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    })
  }

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      })
    }
  }

  const currentYear = new Date().getFullYear()

  const footerSections = [
    {
      title: "Services",
      links: [
        { label: "Tax Services", href: "#services" },
        { label: "Audit & Assurance", href: "#services" },
        { label: "Bookkeeping", href: "#services" },
        { label: "Advisory Services", href: "#services" }
      ]
    },
    {
      title: "Quick Links",
      links: [
        { label: "About Us", href: "#about" },
        { label: "Our Team", href: "#team" },
        { label: "Resources", href: "#resources" },
        { label: "Contact", href: "#contact" }
      ]
    }
  ]

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="container-custom">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="mb-4">
              <h3 className="text-xl font-bold mb-2">
                Islip + Company <span className="text-white">CPAs</span>
              </h3>
              <p className="text-gray-300 font-semibold mb-3 text-sm">
                Fearless. Passionate. Experienced.
              </p>
              <p className="text-gray-300 leading-relaxed max-w-md text-sm">
                With over 30 years of experience, we&apos;re Sacramento&apos;s trusted 
                partner for comprehensive accounting and financial services.
              </p>
            </div>

            {/* Contact Information */}
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-white flex-shrink-0" />
                <span className="text-gray-300 text-xs">
                  3465 American River Dr, Suite D, Sacramento, CA 95864
                </span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-white flex-shrink-0" />
                <a href="tel:9164881900" className="text-gray-300 hover:text-white transition-colors text-xs">
                  (916) 488-1900
                </a>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-white flex-shrink-0" />
                <a href="mailto:islip@islip.net" className="text-gray-300 hover:text-white transition-colors text-xs">
                  islip@islip.net
                </a>
              </div>
              {/* Socials */}
              <div className="flex items-center gap-3 pt-2">
                <a href="#" aria-label="Facebook" className="text-gray-400 hover:text-white transition-colors">
                  <Facebook size={16} />
                </a>
                <a href="#" aria-label="LinkedIn" className="text-gray-400 hover:text-white transition-colors">
                  <Linkedin size={16} />
                </a>
                <a href="#" aria-label="Instagram" className="text-gray-400 hover:text-white transition-colors">
                  <Instagram size={16} />
                </a>
              </div>
            </div>
          </div>

          {/* Footer Links */}
          {footerSections.map((section, index) => (
            <div key={index}>
              <h4 className="text-base font-semibold mb-3 text-white">
                {section.title}
              </h4>
              <ul className="space-y-2">
                {section.links.map((link, linkIndex) => (
                  <li key={linkIndex}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-gray-300 hover:text-white transition-colors text-xs"
                    >
                      {link.label}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
  <div className="border-t border-gray-800 mt-8 pt-4 flex flex-col md:flex-row justify-between items-center gap-3">
          <div className="text-gray-400 text-center md:text-left">
            <p className="text-xs">&copy; {currentYear} Islip + Company, CPAs. All rights reserved. | Professional Corporation</p>
          </div>
          
          {/* Back to Top Button */}
          <button
            onClick={scrollToTop}
            className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group text-xs"
          >
            Back to Top
            <ArrowUp size={12} className="group-hover:-translate-y-1 transition-transform" />
          </button>
        </div>
      </div>
    </footer>
  )
}