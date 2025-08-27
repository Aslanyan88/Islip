'use client'

import { useEffect, useState, useRef } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle } from 'lucide-react'

export function Contact() {
  const [isVisible, setIsVisible] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 2000))
    
    setIsSubmitting(false)
    setIsSubmitted(true)
    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    })

    // Reset success message after 5 seconds
    setTimeout(() => {
      setIsSubmitted(false)
    }, 5000)
  }

  const contactInfo = [
    {
      icon: MapPin,
      title: "Our Office",
      content: "3465 American River Dr, Suite D\nSacramento, CA 95864",
      link: "https://maps.google.com/?q=3465+American+River+Dr,+Suite+D,+Sacramento,+CA+95864"
    },
    {
      icon: Phone,
      title: "Call Us",
      content: "(916) 488-1900",
      link: "tel:9164881900"
    },
    {
      icon: Mail,
      title: "Email Us",
      content: "islip@islip.net",
      link: "mailto:islip@islip.net"
    },
    {
      icon: Clock,
      title: "Office Hours",
      content: "Monday - Friday: 8:00 AM - 6:00 PM\nSaturday: By Appointment",
      link: null
    }
  ]

  const services = [
    "Tax Services",
    "Audit & Assurance",
    "Bookkeeping",
    "Advisory Services",
    "Free Consultation"
  ]

  return (
  <section ref={sectionRef} id="contact" className="slide-section no-snap bg-black text-white">
      <div className="slide-content container-custom">
        {/* Section Header */}
        <div className={`apple-slide-effect text-center mb-6 transition-all duration-1000 ${
          isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
        }`}>
          <h2 className="text-xl lg:text-2xl font-bold mb-3 text-white">
            Get In Touch
          </h2>
          <p className="text-sm text-gray-300 max-w-3xl mx-auto">
            Ready to take control of your financial future? Let&apos;s talk.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Info Card */}
          <div className={`apple-slide-effect lg:col-span-1 transition-all duration-1000 delay-200 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 h-full">
              <h3 className="text-lg font-bold mb-4 text-white">Contact Information</h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <a
                    key={index}
                    href={info.link ?? undefined}
                    target={info.link?.startsWith('http') ? '_blank' : undefined}
                    rel={info.link?.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="flex items-start gap-3 p-3 rounded-lg hover:bg-gray-800 transition-colors"
                  >
                    <div className="p-2 bg-gray-800 rounded-lg">
                      <info.icon size={16} className="text-white" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-white mb-1 text-sm">{info.title}</h4>
                      <p className="text-gray-300 whitespace-pre-line text-xs">{info.content}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact Form Card */}
          <div className={`apple-slide-effect lg:col-span-2 transition-all duration-1000 delay-300 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}>
            <div className="bg-white text-black rounded-xl p-6 shadow-lg border border-gray-100">
              <h3 className="text-lg font-bold mb-2">Send Us a Message</h3>
              <p className="text-sm text-gray-600 mb-4">We typically respond within one business day.</p>

              {isSubmitted ? (
                <div className="text-center py-4">
                  <div className="inline-flex items-center justify-center w-12 h-12 bg-green-100 rounded-full mb-3">
                    <CheckCircle size={24} className="text-green-600" />
                  </div>
                  <h4 className="text-base font-semibold text-black mb-2">Message Sent Successfully!</h4>
                  <p className="text-gray-600 text-sm">Thank you for contacting us. We'll get back to you within 24 hours.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-xs font-medium text-gray-700 mb-1">Full Name *</label>
                    <input id="name" name="name" value={formData.name} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent" placeholder="Enter your full name" />
                  </div>
                  <div>
                    <label htmlFor="email" className="block text-xs font-medium text-gray-700 mb-1">Email Address *</label>
                    <input id="email" name="email" type="email" value={formData.email} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent" placeholder="Enter your email address" />
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-xs font-medium text-gray-700 mb-1">Phone Number</label>
                    <input id="phone" name="phone" type="tel" value={formData.phone} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent" placeholder="Enter your phone number" />
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-xs font-medium text-gray-700 mb-1">Service Needed</label>
                    <select id="service" name="service" value={formData.service} onChange={handleInputChange} className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent">
                      <option value="">Select a service...</option>
                      {services.map((service) => (
                        <option key={service} value={service.toLowerCase().replace(/ /g, '-')}>{service}</option>
                      ))}
                    </select>
                  </div>
                  <div className="md:col-span-2">
                    <label htmlFor="message" className="block text-xs font-medium text-gray-700 mb-1">Message *</label>
                    <textarea id="message" name="message" rows={4} value={formData.message} onChange={handleInputChange} required className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-black focus:border-transparent resize-none" placeholder="Tell us about your needs..." />
                  </div>
                  <div className="md:col-span-2">
                    <button type="submit" disabled={isSubmitting} className="w-full btn btn-primary text-sm py-2 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed">
                      {isSubmitting ? (<><div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" /> Sending Message...</>) : (<><Send size={14} /> Send Message</>)}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}