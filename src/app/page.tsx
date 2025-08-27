'use client'

import { Navigation } from '@/components/Navigation'
import { Hero } from '@/components/Hero'
import { About } from '@/components/About'
import { Services } from '@/components/Services'
import { Team } from '@/components/Team'
import { Testimonials } from '@/components/Testimonials'
import { Contact } from '@/components/Contact'
import { Footer } from '@/components/Footer'
import { SlideObserver } from '@/components/SlideObserver'

export default function Home() {
  return (
    <main className="min-h-screen">
      <SlideObserver />
      <Navigation />
      <Hero />
      <About />
      <Services />
  <Testimonials />
      <Team />
      <Contact />
      <Footer />
    </main>
  )
}