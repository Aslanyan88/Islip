'use client'

import { useEffect, useState, useRef } from 'react'
import { Award, Users, Shield, CheckCircle } from 'lucide-react'

export function About() {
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

  const benefits = [
    "30+ years of proven expertise",
    "Personalized service approach",
    "Comprehensive financial solutions",
    "Local Sacramento knowledge",
    "Technology-forward practices",
    "Competitive pricing"
  ]

  const values = [
    {
      icon: Award,
      title: "Certified Excellence",
      description: "Licensed CPAs with continuous professional education"
    },
    {
      icon: Users,
      title: "Client-Focused",
      description: "Responsive communication and personalized attention"
    },
    {
      icon: Shield,
      title: "Trusted Advisor",
      description: "Proactive planning and strategic financial guidance"
    }
  ]

  return (
    <section ref={sectionRef} id="about" className="slide-section bg-black text-white">
      <div className="slide-content container-custom">
        {/* Section Header */}
        <div className="apple-slide-effect text-center mb-6">
          <h2 className="text-xl lg:text-2xl font-bold mb-2 text-white">
            About Islip + Company
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl mx-auto">
            Building trust through expertise and personalized service
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-6 items-center">
          {/* Content */}
          <div className={`transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
          }`}>
            <h3 className="text-xl font-bold mb-4 text-white">
              Your Trusted Financial Partner
            </h3>
            
            <div className="space-y-4 mb-6">
              <p className="text-gray-300 text-sm leading-relaxed">
                With over three decades of dedicated service, Islip + Company has built a 
                reputation as Sacramento&apos;s trusted CPA firm. Our team of experienced 
                professionals combines technical expertise with personalized attention to 
                deliver exceptional results for our clients.
              </p>
              
              <p className="text-gray-300 text-sm leading-relaxed">
                We understand that every business is unique, which is why we tailor our 
                services to meet your specific needs and goals. From complex auditing to 
                strategic tax planning, we&apos;re here to help you achieve financial success.
              </p>
            </div>

            <div className="mb-6">
              <h4 className="text-lg font-semibold mb-4 text-white">
                Why Choose Islip + Company?
              </h4>
              <div className="grid sm:grid-cols-2 gap-2">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <CheckCircle size={16} className="text-white flex-shrink-0" />
                    <span className="text-gray-300 text-sm">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Value Cards */}
          <div className={`space-y-4 transition-all duration-1000 delay-400 ${
            isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
          }`}>
            {values.map((value, index) => (
              <div key={index} className="card p-4 card-hover group bg-gray-900 border border-gray-800">
                <div className="flex items-start gap-3">
                  <div className="p-2 bg-gray-800 rounded-lg group-hover:bg-gray-700 transition-colors">
                    <value.icon size={24} className="text-white" />
                  </div>
                  <div>
                    <h4 className="text-base font-semibold mb-2 text-white">
                      {value.title}
                    </h4>
                    <p className="text-gray-300 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}