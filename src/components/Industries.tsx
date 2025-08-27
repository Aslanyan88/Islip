'use client'

import { useEffect, useState, useRef } from 'react'
import { Heart, Scale, Building, HeartHandshake, Briefcase, Store } from 'lucide-react'

export function Industries() {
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

  const industries = [
    {
      icon: HeartHandshake,
      title: "Healthcare Practices",
      color: "text-red-500",
      bgColor: "bg-red-50 group-hover:bg-red-100"
    },
    {
      icon: Scale,
      title: "Legal Firms",
      color: "text-blue-500",
      bgColor: "bg-blue-50 group-hover:bg-blue-100"
    },
    {
      icon: Building,
      title: "Real Estate",
      color: "text-green-500",
      bgColor: "bg-green-50 group-hover:bg-green-100"
    },
    {
      icon: Heart,
      title: "Non-Profits",
      color: "text-purple-500",
      bgColor: "bg-purple-50 group-hover:bg-purple-100"
    },
    {
      icon: Briefcase,
      title: "Professional Services",
      color: "text-indigo-500",
      bgColor: "bg-indigo-50 group-hover:bg-indigo-100"
    },
    {
      icon: Store,
      title: "Small Businesses",
      color: "text-orange-500",
      bgColor: "bg-orange-50 group-hover:bg-orange-100"
    }
  ]

  return (
    <section ref={sectionRef} className="section-padding bg-white">
      <div className="container-custom">
        {/* Section Header */}
        <div className={`text-center mb-16 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-gray-900">
            Industries We Serve
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Specialized expertise across diverse sectors
          </p>
        </div>

        {/* Industries Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
          {industries.map((industry, index) => (
            <div
              key={index}
              className={`group text-center p-6 rounded-xl transition-all duration-1000 hover:scale-105 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full mb-4 transition-colors ${industry.bgColor}`}>
                <industry.icon size={32} className={industry.color} />
              </div>
              <h4 className="font-semibold text-gray-900 group-hover:text-primary-600 transition-colors">
                {industry.title}
              </h4>
            </div>
          ))}
        </div>

        {/* Bottom Description */}
        <div className={`text-center mt-12 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
            Our diverse industry experience allows us to understand the unique challenges 
            and opportunities in your sector. We provide tailored solutions that address 
            industry-specific regulations, best practices, and financial strategies.
          </p>
        </div>
      </div>
    </section>
  )
}