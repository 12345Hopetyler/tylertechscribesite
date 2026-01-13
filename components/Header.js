'use client'
import { useState, useEffect } from 'react'

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
    setIsMenuOpen(false)
  }

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && isMenuOpen) {
        setIsMenuOpen(false)
      }
    }
    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isMenuOpen])

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/95 backdrop-blur-sm shadow-md' : 'bg-white/80 backdrop-blur-sm'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo and Brand */}
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
              <span className="text-white text-xl font-bold">💻</span>
            </div>
            <div>
              <h1 className="text-xl font-bold text-neutral-900">TYLERTECH SCRIBE</h1>
              <p className="text-xs text-neutral-600 hidden sm:block">Digital Solutions & IT Training</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <button onClick={() => scrollToSection('home')} className="text-neutral-700 hover:text-blue-600 transition-colors font-medium">Home</button>
            <button onClick={() => scrollToSection('services')} className="text-neutral-700 hover:text-blue-600 transition-colors font-medium">Services</button>
            <button onClick={() => scrollToSection('about')} className="text-neutral-700 hover:text-blue-600 transition-colors font-medium">About</button>
            <button onClick={() => scrollToSection('clients')} className="text-neutral-700 hover:text-blue-600 transition-colors font-medium">Clients</button>
            <button onClick={() => scrollToSection('contact')} className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300">Contact</button>
          </nav>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <div className="w-6 h-5 flex flex-col justify-between">
              <span className={`w-full h-0.5 bg-neutral-900 transition-all ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
              <span className={`w-full h-0.5 bg-neutral-900 transition-all ${isMenuOpen ? 'opacity-0' : ''}`}></span>
              <span className={`w-full h-0.5 bg-neutral-900 transition-all ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
            </div>
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 space-y-3 border-t border-neutral-200">
            <button onClick={() => scrollToSection('home')} className="block w-full text-left px-4 py-2 text-neutral-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">Home</button>
            <button onClick={() => scrollToSection('services')} className="block w-full text-left px-4 py-2 text-neutral-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">Services</button>
            <button onClick={() => scrollToSection('about')} className="block w-full text-left px-4 py-2 text-neutral-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">About</button>
            <button onClick={() => scrollToSection('clients')} className="block w-full text-left px-4 py-2 text-neutral-700 hover:bg-blue-50 hover:text-blue-600 rounded-lg transition-colors">Clients</button>
            <button onClick={() => scrollToSection('contact')} className="block w-full text-left px-4 py-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all">Contact</button>
          </div>
        )}
      </div>
    </header>
  )
}
