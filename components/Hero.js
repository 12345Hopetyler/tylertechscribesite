'use client'
import { useEffect, useRef } from 'react'
import Image from 'next/image'

export default function Hero() {
  const heroImageRef = useRef(null)

  useEffect(() => {
    const img = heroImageRef.current
    if (!img) return

    const hero = document.querySelector('.hero')
    if (!hero) return

    function update() {
      const rect = hero.getBoundingClientRect()
      const center = rect.top + rect.height / 2 - window.innerHeight / 2
      const offset = Math.max(-150, Math.min(150, -center * 0.12))
      img.style.transform = `translateY(${offset}px) rotate(${offset * 0.02}deg)`
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const scrollToContact = (e) => {
    e.preventDefault()
    const element = document.getElementById('contact')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className="hero" id="hero" aria-label="Hero">
      <div className="container hero-inner">
        <div className="hero-left">
          <p className="eyebrow">Fast &amp; Reliable</p>
          <h1>Hi — I help businesses launch <span className="highlight">fast, accessible websites</span>.</h1>
          <p className="lead">I build clean, high-performance web apps and sites using React and Next.js, focused on speed, accessibility and measurable results.</p>
          <div className="hero-ctas">
            <a href="#contact" className="cta primary" onClick={scrollToContact}>Get a quote</a>
            <a href="/cv/Hope-Chirwa-CV.html" className="cta secondary">Download CV</a>
          </div>
        </div>

        <div className="hero-right" aria-hidden="true">
          <div className="hero-panel">
            <img 
              src="/images/hero-devices.svg" 
              alt="Project preview" 
              className="hero-image hero-image--float" 
              id="heroDevice"
              ref={heroImageRef}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
