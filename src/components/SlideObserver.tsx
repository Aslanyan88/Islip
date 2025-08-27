'use client'

import { useEffect } from 'react'

export function SlideObserver() {
  useEffect(() => {
    // Observe slide sections and reveal elements when in view
    const observerOptions = {
      threshold: 0.05,
      rootMargin: '0px 0px -10% 0px'
    } as IntersectionObserverInit

    const slideObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view')
          // Also add visible class for child elements
          const slideElements = entry.target.querySelectorAll('.apple-slide-effect')
          
          slideElements.forEach((el, index) => {
            // Stagger using rAF + timeout for smoother scheduling
            requestAnimationFrame(() => {
              setTimeout(() => {
                el.classList.add('visible')
              }, index * 120)
            })
          })

          // Stop observing this section once revealed
          slideObserver.unobserve(entry.target)
        }
      })
    }, observerOptions)

    // Observe all slide sections
    const slides = document.querySelectorAll('.slide-section')
    slides.forEach((slide) => {
      slideObserver.observe(slide)
    })

    return () => {
      slideObserver.disconnect()
    }
  }, [])

  return null
}