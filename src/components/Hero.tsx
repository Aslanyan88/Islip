'use client'

import { useEffect, useState } from 'react'
import { ArrowRight, Award, Users, Shield } from 'lucide-react'

export function Hero() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
  }, [])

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

  const stats = [
    {
      icon: Award,
      number: "30+",
      label: "Years Experience"
    },
    {
      icon: Users,
      number: "500+",
      label: "Satisfied Clients"
    },
    {
      icon: Shield,
      number: "100%",
      label: "Confidential"
    }
  ]

  return (
  <section id="home" className="slide-section bg-white text-black">
      {/* Content */}
  <div className="slide-content container-custom text-center relative pt-20 md:pt-32 pb-24 md:pb-28">
          <h1 className="apple-slide-effect text-3xl lg:text-5xl font-bold mb-4 text-balance text-black">
 <span className="font-bold">Islip + Company, CPAs</span>
          </h1>
          
          <p className="apple-slide-effect text-lg lg:text-xl mb-3 text-black font-medium">
            Tax, Accounting, and Advisory — Done Right.
          </p>
          
          <p className="apple-slide-effect text-base lg:text-lg mb-8 max-w-2xl mx-auto text-black leading-relaxed">
            With over 30 years of proven expertise, Islip + Company delivers comprehensive 
            financial solutions for businesses, individuals, and non-profits throughout Sacramento.
          </p>
          
      <div className="apple-slide-effect flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center mb-8">
            <button
              onClick={() => scrollToSection('#contact')}
        className="btn btn-primary w-full sm:w-auto px-6 py-3 flex items-center gap-2 group text-base"
            >
              Schedule Free Consultation
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => scrollToSection('#services')}
        className="btn btn-secondary w-full sm:w-auto px-6 py-3 text-base"
            >
              Our Services
            </button>
          </div>

        {/* Stats */}
  <div className="apple-slide-effect grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 max-w-2xl mx-auto">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="inline-flex items-center justify-center w-12 h-12 bg-gray-100 rounded-full mb-2 group-hover:bg-gray-200 transition-colors">
                <stat.icon size={20} className="text-black" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold mb-1 text-black">
                {stat.number}
              </div>
              <div className="text-sm text-black font-medium">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
        
        {/* Scroll Indicator */}
  <div className="absolute bottom-6 md:bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce-subtle">
          <div className="w-6 h-10 border-2 border-black rounded-full flex justify-center">
            <div className="w-1 h-3 bg-black rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}