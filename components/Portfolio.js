'use client'
import { useEffect } from 'react'

export default function Portfolio() {
  useEffect(() => {
    // Lightbox functionality
    const modal = document.createElement('div')
    modal.className = 'lightbox'
    modal.innerHTML = `
      <div class="lightbox-inner" role="dialog" aria-modal="true" aria-label="Project preview">
        <button class="lightbox-close" aria-label="Close">×</button>
        <img class="lightbox-img" src="" alt="">
        <div class="lightbox-caption"></div>
      </div>`
    document.body.appendChild(modal)

    const lb = document.querySelector('.lightbox')
    const lbImg = lb.querySelector('.lightbox-img')
    const lbCaption = lb.querySelector('.lightbox-caption')
    const lbClose = lb.querySelector('.lightbox-close')

    function openLightbox(src, alt, caption) {
      lbImg.src = src
      lbImg.alt = alt || ''
      lbCaption.textContent = caption || ''
      lb.classList.add('open')
      document.body.style.overflow = 'hidden'
      lbClose.focus()
    }

    function closeLightbox() {
      lb.classList.remove('open')
      document.body.style.overflow = ''
    }

    const handleClick = (e) => {
      const card = e.target.closest('.project-card')
      if (card) {
        e.preventDefault()
        const href = card.getAttribute('href') || card.href
        if (href) {
          try { window.open(href, '_blank', 'noopener') } catch (err) {}
        }
        const img = card.querySelector('img')
        const title = card.querySelector('strong')?.textContent || ''
        openLightbox(img.src, img.alt, title)
      }
    }

    document.addEventListener('click', handleClick)
    lbClose.addEventListener('click', closeLightbox)
    lb.addEventListener('click', function(e) { if (e.target === lb) closeLightbox() })
    document.addEventListener('keydown', function(e) { if (e.key === 'Escape') closeLightbox() })

    return () => {
      document.removeEventListener('click', handleClick)
      document.body.removeChild(modal)
    }
  }, [])

  const projects = [
    {
      href: "https://constratechtrading.com/",
      image: "/images/contratech.png",
      title: "ConstraTech Trading",
      category: "eCommerce / corporate site"
    },
    {
      href: "https://drsh.mw",
      image: "/images/drsh.png",
      title: "DRSH",
      category: "Healthcare portal"
    },
    {
      href: "https://mlw.mw",
      image: "/images/mlw.png",
      title: "MLW",
      category: "Company website"
    }
  ]

  return (
    <section id="portfolio" className="card">
      <h2>Selected Work</h2>
      <p>Here are a few projects we've completed successfully:</p>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <a 
            key={index}
            className="project-card" 
            href={project.href} 
            target="_blank" 
            rel="noopener noreferrer"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              loading="lazy"
            />
            <div className="project-meta">
              <strong>{project.title}</strong>
              <span>{project.category}</span>
            </div>
          </a>
        ))}
      </div>
    </section>
  )
}
