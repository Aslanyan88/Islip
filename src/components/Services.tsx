'use client'

import { useEffect, useState, useRef } from 'react'
import { Calculator, Search, Book, TrendingUp, ArrowRight } from 'lucide-react'

export function Services() {
  const [isVisible, setIsVisible] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 }
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const scrollToContact = () => {
    const element = document.querySelector('#contact')
    if (element) {
      const offset = 80
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
      window.scrollTo({
        top: elementPosition - offset,
        behavior: 'smooth'
      })
    }
  }

  const services = [
    {
      icon: Calculator,
      title: "Tax Services",
      description: "Professional tax preparation, planning, and representation services for individuals and businesses.",
      features: [
        "Individual tax preparation and planning",
        "Business tax returns (C-Corp, S-Corp, Partnership, LLC)",
        "Tax resolution and IRS representation",
        "Quarterly tax planning consultations",
        "Multi-state tax compliance",
        "Estate and gift tax planning"
      ],
      gradient: "from-blue-500 to-blue-600"
    },
    {
      icon: Search,
      title: "Audit & Assurance",
      description: "Independent financial statement auditing and assurance services to ensure accuracy and compliance.",
      features: [
        "Financial statement audits",
        "Review and compilation services",
        "Internal control assessments",
        "Non-profit organization audits",
        "Government compliance audits",
        "Fraud investigation services"
      ],
      gradient: "from-green-500 to-green-600"
    },
    {
      icon: Book,
      title: "Bookkeeping",
      description: "Comprehensive record keeping and financial management to maintain accurate business records.",
      features: [
        "Monthly financial statements",
        "Accounts payable/receivable management",
        "Payroll processing",
        "QuickBooks setup and training",
        "Financial reporting",
        "Cash flow management"
      ],
      gradient: "from-purple-500 to-purple-600"
    },
    {
      icon: TrendingUp,
      title: "Advisory Services",
      description: "Strategic financial guidance to help your business grow and thrive in today's competitive market.",
      features: [
        "Business formation and structuring",
        "Financial planning and analysis",
        "Cash flow management",
        "Mergers and acquisitions support",
        "Succession planning",
        "Business valuation services"
      ],
      gradient: "from-orange-500 to-orange-600"
    }
  ]

  return (
  <section ref={sectionRef} id="services" className="slide-section bg-white text-black">
      <div className="slide-content container-custom">
        {/* Section Header */}
        <div className={`apple-slide-effect text-center mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-xl lg:text-2xl font-bold mb-3 text-black">
            Our Services
          </h2>
          <p className="text-sm text-gray-600 max-w-3xl mx-auto">
            Comprehensive financial solutions tailored to your needs
          </p>
        </div>

        {/* Services Grid */}
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
          {services.map((service, index) => (
            <div
              key={index}
              className={`card p-4 card-hover group transition-all duration-1000 h-full flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Service Header */}
              <div className="flex items-start gap-3 mb-3">
                <div className="p-2.5 bg-gray-100 rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                  <service.icon size={20} className="text-black" />
                </div>
                <div className="flex-1">
                  <h3 className="text-base font-bold mb-1.5 text-black">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm leading-relaxed">
                    {service.description}
                  </p>
                </div>
              </div>

              {/* Features List */}
              <div className="mb-4 flex-grow">
                <ul className="space-y-1">
                  {service.features.slice(0, 4).map((feature, featureIndex) => (
                    <li key={featureIndex} className="flex items-start gap-2 text-gray-600">
                      <div className="w-1 h-1 bg-black rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-xs">{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* CTA Button */}
              <div className="mt-auto">
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 text-black hover:text-gray-600 text-sm sm:text-base font-semibold transition-colors group-hover:gap-3 py-2"
                >
                  Learn More
                  <ArrowRight size={12} className="transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}