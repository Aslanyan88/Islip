'use client'

import { useEffect, useState, useRef } from 'react'
import { User, GraduationCap } from 'lucide-react'

export function Team() {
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

  const teamMembers = [
    {
      name: "John Islip, CPA",
      title: "Managing Partner",
      bio: "With over 30 years of experience, John founded Islip + Company with a vision to provide personalized, high-quality accounting services to the Sacramento community.",
      credentials: ["CPA", "MBA Finance"],
      gradient: "from-blue-500 to-blue-600"
    },
    {
      name: "Sarah Johnson, CPA",
      title: "Senior Tax Manager",
      bio: "Sarah specializes in complex tax planning and has helped hundreds of clients navigate challenging tax situations with creative solutions.",
      credentials: ["CPA", "Tax Specialist"],
      gradient: "from-green-500 to-green-600"
    },
    {
      name: "Michael Chen, CPA",
      title: "Audit Manager",
      bio: "Michael brings extensive audit experience from both public and private sectors, ensuring thorough and efficient audit services for our clients.",
      credentials: ["CPA", "Audit Specialist"],
      gradient: "from-purple-500 to-purple-600"
    }
  ]

  return (
  <section ref={sectionRef} id="team" className="slide-section bg-white text-black">
      <div className="slide-content container-custom">
        {/* Section Header */}
        <div className={`apple-slide-effect text-center mb-8 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-xl lg:text-2xl font-bold mb-3 text-black">
            Meet Our Team
          </h2>
          <p className="text-sm text-gray-600 max-w-3xl mx-auto">
            Experienced professionals dedicated to your success
          </p>
        </div>

        {/* Team Grid */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 sm:gap-4">
          {teamMembers.map((member, index) => (
            <div
              key={index}
              className={`card p-4 text-center card-hover transition-all duration-1000 h-full flex flex-col ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
              }`}
              style={{ transitionDelay: `${index * 200}ms` }}
            >
              {/* Profile Photo Placeholder */}
              <div className="relative mb-4">
                <div className={`w-16 h-16 mx-auto rounded-full bg-gray-100 flex items-center justify-center mb-3 shadow-sm`}>
                  <User size={24} className="text-black" />
                </div>
              </div>

              {/* Member Info */}
              <div className="space-y-3 flex-grow flex flex-col">
                <div>
                  <h3 className="text-base font-bold text-black mb-1">
                    {member.name}
                  </h3>
                  <p className="text-sm font-semibold text-gray-600 mb-2">
                    {member.title}
                  </p>
                </div>

                <div className="flex-grow">
                  <p className="text-gray-600 text-xs leading-relaxed">
                    {member.bio}
                  </p>
                </div>

                {/* Credentials */}
                <div className="flex flex-wrap justify-center gap-1 pt-2 mt-auto">
                  {member.credentials.map((credential, credIndex) => (
                    <span
                      key={credIndex}
                      className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium"
                    >
                      <GraduationCap size={10} />
                      {credential}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className={`apple-slide-effect text-center mt-8 transition-all duration-1000 delay-600 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
      <div className="bg-black rounded-lg p-4 lg:p-6 text-white">
            <h3 className="text-lg font-bold mb-2 text-white">
              Experience the Islip + Company Difference
            </h3>
            <p className="text-sm text-white mb-4 max-w-2xl mx-auto">
              Our team&apos;s combined expertise and personalized approach ensure 
              you receive the highest quality financial guidance and support.
            </p>
            <button
              onClick={() => {
                const element = document.querySelector('#contact')
                if (element) {
                  const offset = 80
                  const elementPosition = element.getBoundingClientRect().top + window.pageYOffset
                  window.scrollTo({
                    top: elementPosition - offset,
                    behavior: 'smooth'
                  })
                }
              }}
        className="text-sm px-4 py-2 bg-white text-black font-semibold rounded-lg hover:bg-gray-100 transition-colors"
            >
              Meet with Our Team
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}