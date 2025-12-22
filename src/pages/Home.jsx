import React from 'react';
import Hero from '../components/Hero';
import Features from '../components/Features';
import About from '../components/About';
import Achievements from '../components/Achievements';
import Services from '../components/Services';
import Partners from '../components/Partners';
import Testimonials from '../components/Testimonials';
import ContactUs from '../components/ContactUs';

export default function Home() {
  return (
    <main>
      <Hero />
      <Features />
      <About />
      <Achievements />
      <Services />
      <Partners />
      <Testimonials />
      <ContactUs />
    </main>
  );
}
