'use client'

import { Star, Quote } from 'lucide-react'

export function Testimonials() {

  const testimonials = [
    {
      name: "David Martinez",
      title: "CEO, Sacramento Tech Solutions",
      content: "Islip + Company saved our business over $50,000 in taxes through their strategic planning. Their expertise and attention to detail is unmatched.",
      rating: 5
    },
    {
      name: "Linda Thompson",
      title: "Executive Director, Sacramento Youth Foundation",
      content: "Professional, responsive, and incredibly knowledgeable. They've handled our non-profit's audit for 5 years with exceptional service every time.",
      rating: 5
    },
    {
      name: "Robert Kim",
      title: "Owner, Kim's Restaurant Group",
      content: "Their bookkeeping services transformed our financial management. Now we have clear, accurate reports that help us make better business decisions.",
      rating: 5
    }
  ]

  const StarRating = ({ rating }: { rating: number }) => (
    <div className="flex gap-1 justify-center mb-4">
      {[...Array(rating)].map((_, i) => (
        <span key={i} className="inline-flex transition-transform duration-200 hover:scale-110">
          <Star size={20} className="text-yellow-400 fill-yellow-400" />
        </span>
      ))}
    </div>
  )

  return (
    <section id="testimonials" className="slide-section bg-black text-white">
      <div className="slide-content container-custom">
        {/* Section Header */}
        <div className="apple-slide-effect text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold mb-6 text-white">
            Client Testimonials
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            What our clients say about working with us
          </p>
        </div>

        {/* Testimonials Grid */}
  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="apple-slide-effect p-8 text-center relative h-full flex flex-col bg-gray-900 border border-gray-800 rounded-xl shadow-lg"
            >
              {/* Quote Icon */}
              <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center shadow-lg">
                  <Quote size={16} className="text-black" />
                </div>
              </div>

              {/* Rating */}
              <StarRating rating={testimonial.rating} />

              {/* Content */}
              <div className="flex-grow flex flex-col justify-center">
                <blockquote className="text-gray-300 text-lg leading-relaxed mb-6 italic">
                  &quot;{testimonial.content}&quot;
                </blockquote>
              </div>

              {/* Author */}
              <div className="border-t border-gray-800 pt-6 mt-auto">
                <h4 className="font-bold text-white text-lg">
                  {testimonial.name}
                </h4>
                <p className="text-gray-400 mt-1">
                  {testimonial.title}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="apple-slide-effect mt-16">
          <div className="bg-gray-900 rounded-2xl p-8 lg:p-12 shadow-lg border border-gray-800">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
              <div className="group">
                <div className="text-4xl font-bold text-white mb-2">
                  500+
                </div>
                <div className="text-gray-400 font-medium">
                  Happy Clients
                </div>
              </div>
              <div className="group">
                <div className="text-4xl font-bold text-white mb-2">
                  30+
                </div>
                <div className="text-gray-400 font-medium">
                  Years Experience
                </div>
              </div>
              <div className="group">
                <div className="text-4xl font-bold text-white mb-2">
                  98%
                </div>
                <div className="text-gray-400 font-medium">
                  Client Satisfaction
                </div>
              </div>
              <div className="group">
                <div className="text-4xl font-bold text-white mb-2">
                  24/7
                </div>
                <div className="text-gray-400 font-medium">
                  Support Available
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}