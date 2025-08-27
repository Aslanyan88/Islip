'use client'

import { useEffect, useState, useRef } from 'react'
import { Calendar, PieChart, Building2, Calculator, Download, ExternalLink } from 'lucide-react'

export function Resources() {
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

  const resources = [
    {
      icon: Calendar,
      title: "2024 Tax Calendar",
      description: "Important tax deadlines and planning dates to keep your business compliant.",
      type: "Resource",
      action: "Contact for Details",
      actionIcon: ExternalLink,
      gradient: "from-gray-500 to-gray-600"
    },
    {
      icon: PieChart,
      title: "Financial Planning Guide",
      description: "Strategic tips for business growth and financial management best practices.",
      type: "Resource",
      action: "Contact for Details",
      actionIcon: ExternalLink,
      gradient: "from-gray-500 to-gray-600"
    },
    {
      icon: Building2,
      title: "Business Formation Guide",
      description: "Everything you need to know about choosing the right business structure.",
      type: "Resource",
      action: "Contact for Details",
      actionIcon: ExternalLink,
      gradient: "from-gray-500 to-gray-600"
    },
    {
      icon: Calculator,
      title: "Tax Planning Consultation",
      description: "Estimate potential tax savings with personalized planning consultation.",
      type: "Service",
      action: "Contact for Details",
      actionIcon: ExternalLink,
      gradient: "from-gray-500 to-gray-600"
    }
  ]

  return (
    <section ref={sectionRef} id="resources" className="section-padding bg-bg-section">
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-text-primary">
            Resources & Insights
          </h2>
          <p className="text-xl text-text-secondary max-w-3xl mx-auto">
            Stay informed with our latest financial guidance and updates
          </p>
        </div>

        {/* Resources Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {resources.map((resource, index) => (
            <div
              key={index}
              className={`card p-8 card-hover group transition-all duration-1000 h-full flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Resource Header */}
              <div className="flex items-start gap-4 mb-6">
                <div className="p-4 bg-hover-bg rounded-lg shadow-sm group-hover:shadow-md transition-shadow">
                  <resource.icon size={32} className="text-text-primary" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-xs font-medium text-text-secondary bg-hover-bg px-2 py-1 rounded-full">
                      {resource.type}
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-text-primary">
                    {resource.title}
                  </h3>
                </div>
              </div>

              {/* Description */}
              <div className="flex-grow">
                <p className="text-text-secondary leading-relaxed mb-6">
                  {resource.description}
                </p>
              </div>

              {/* CTA Button */}
              <div className="mt-auto">
                <button
                  onClick={scrollToContact}
                  className="inline-flex items-center gap-2 text-text-primary hover:text-text-secondary font-semibold transition-all group-hover:gap-3"
                >
                  Contact for Details
                  <resource.actionIcon size={16} className="transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Newsletter Signup */}
        <div className={`mt-16 transition-all duration-1000 delay-800 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <div className="bg-bg-dark rounded-2xl p-8 lg:p-12 text-center text-white">
            <h3 className="text-3xl font-bold mb-4 text-text-light">
              Stay Updated with Financial Insights
            </h3>
            <p className="text-lg text-gray-300 mb-8 max-w-2xl mx-auto">
              Subscribe to receive quarterly updates on tax law changes, 
              financial planning tips, and industry insights directly in your inbox.
            </p>
            
            <div className="max-w-md mx-auto">
              <form className="flex flex-col sm:flex-row gap-4">
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="flex-1 px-4 py-3 rounded-lg text-text-primary focus:outline-none focus:ring-2 focus:ring-gray-400"
                  required
                />
                <button
                  type="submit"
                  className="btn btn-primary px-8 py-3 whitespace-nowrap"
                >
                  Subscribe
                </button>
              </form>
              <p className="text-sm text-gray-400 mt-3">
                No spam. Unsubscribe at any time.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}