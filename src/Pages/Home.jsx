import React from 'react'
import { About } from '../components/About'
import Features from '../components/Features'
import Hero from '../components/Hero'
import { Testimonials } from '../components/Testimonials'
import { Pricing } from '../components/Pricing'
import { SimpleCta } from '../components/SimpleCta'
import { Patient } from '../components/Patient'
import Faq from '../components/Faq'

const Home = () => {
  return (
    <div>
      <Hero />
      <About />
      <Features />
      <SimpleCta />
      <Patient />
      <Testimonials />
      <Faq />
      <Pricing />


    </div>
  )
}

export default Home