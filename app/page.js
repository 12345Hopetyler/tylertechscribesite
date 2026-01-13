'use client'
import { useState, useEffect } from 'react'
import Header from '../components/Header'
import ServiceCard from '../components/ServiceCard'
import ContactForm from '../components/ContactForm'

export default function Home() {
  const [openFaq, setOpenFaq] = useState(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('animate')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.animate-on-scroll').forEach((el) => {
      observer.observe(el)
    })

    return () => observer.disconnect()
  }, [])

  const services = [
    {
      icon: "💻",
      title: "IT Fundamentals Training",
      description: "This course introduces learners to essential computer concepts and skills required in today's digital world. It is ideal for beginners and anyone looking to strengthen their understanding of information technology.",
      features: ["Basic computer operations", "Introduction to hardware and software", "Operating systems basics", "Internet usage and online safety", "Introduction to digital tools"]
    },
    {
      icon: "💼",
      title: "Office Applications Training",
      description: "A practical, hands-on course focused on improving productivity using common office software. Learners gain real-world skills applicable in offices, schools, and businesses.",
      features: ["Microsoft Word (documents & formatting)", "Microsoft Excel (spreadsheets & formulas)", "Microsoft PowerPoint (presentations)", "File management and productivity tips"]
    },
    {
      icon: "🌐",
      title: "Web Design & Development Training",
      description: "This course equips learners with the skills needed to design and build modern, responsive websites from scratch.",
      features: ["HTML, CSS, and basic JavaScript", "Website structure and layout", "Responsive design principles", "Introduction to web hosting and domains", "Best practices for modern websites"]
    },
    {
      icon: "🎨",
      title: "Graphic Design Training",
      description: "A creative course designed to teach visual communication and digital design skills using industry-standard tools.",
      features: ["Design principles and branding", "Logo and poster design", "Social media graphics", "Introduction to design software", "Preparing designs for print and digital use"]
    },
    {
      icon: "📄",
      title: "CV Writing & Career Preparation",
      description: "This course helps individuals create professional CVs that stand out and communicate skills effectively.",
      features: ["CV structure and formatting", "Writing strong personal profiles", "Presenting skills and experience", "Tailoring CVs for different roles", "Basic cover letter guidance"]
    }
  ]

  const faqs = [
    { question: "Do you handle content and hosting?", answer: "Yes—content guidance and hosting/domain setup can be included if needed." },
    { question: "Can you train teams on‑site?", answer: "Yes. Individual and group sessions are available (custom curricula)." },
    { question: "Do you offer retainer support?", answer: "Yes—monthly or quarterly maintenance and updates." }
  ]

  const processSteps = [
    { step: "01", title: "Discover", description: "Understand your goals, audience, and success metrics" },
    { step: "02", title: "Design", description: "Draft structure, wireframes, and visual direction" },
    { step: "03", title: "Develop", description: "Build, test, optimise performance and accessibility" },
    { step: "04", title: "Deliver", description: "Launch with training/hand‑over and simple documentation" },
    { step: "05", title: "Support", description: "Optional maintenance & content updates" }
  ]

  const coreValues = ["Quality", "Clarity", "Reliability", "Respect", "Continuous Learning"]

  return (
    <>
      <Header />

      <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-blue-50 to-purple-50 pt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-on-scroll">
            <div className="inline-flex items-center bg-blue-100 text-blue-700 text-sm font-medium px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2 animate-pulse"></span>
              Available for new projects
            </div>
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-neutral-900 leading-tight mb-6">
              Designing. Developing. <span className="gradient-text">Empowering Through Technology.</span>
            </h1>
            <div className="text-lg sm:text-xl text-blue-600 font-semibold mb-6">
              TYLERTECH SCRIBE
            </div>
            <p className="text-xl text-neutral-700 leading-relaxed mb-8 max-w-3xl mx-auto">
              Delivers modern digital solutions, creative designs, and practical IT training that help organizations and individuals in Malawi thrive in the digital era.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="#contact" onClick={(e) => { e.preventDefault(); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-primary">
                Get Started
                <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
              <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-secondary">Explore Our Services</a>
              <a href="#services" onClick={(e) => { e.preventDefault(); document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' }) }} className="btn btn-secondary">Enroll for Training</a>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16 animate-on-scroll">
              <h2 className="text-4xl font-bold text-neutral-900 mb-6">About TYLERTECH SCRIBE</h2>
            </div>
            <div className="animate-on-scroll">
              <div className="bg-white border border-neutral-200 rounded-2xl p-8 md:p-12 shadow-lg">
                <div className="prose prose-lg max-w-none">
                  <p className="text-xl text-neutral-700 leading-relaxed mb-6">
                    TYLERTECH SCRIBE delivers modern digital solutions, creative designs, and practical IT training that help 
                    organizations and individuals in Malawi thrive in the digital era. We design innovative websites, develop 
                    smart systems, and provide hands-on IT training to transform how organizations work.
                  </p>
                  <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mb-6 rounded">
                    <p className="text-xl font-semibold text-blue-900">
                      At TYLERTECH SCRIBE, we don't just build technology — we build confidence, capability, and digital growth.
                    </p>
                  </div>
                  <h3 className="text-2xl font-bold text-neutral-900 mb-4">What you can expect:</h3>
                  <ul className="space-y-3 text-neutral-700">
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-blue-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Modern, reliable, and user-friendly digital solutions
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-blue-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Practical IT skills that drive efficiency and innovation
                    </li>
                    <li className="flex items-start">
                      <svg className="w-6 h-6 text-blue-500 mr-3 mt-1 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Training and solutions that promote sustainable growth
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Training Courses & Services</h2>
            <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
              Comprehensive training programs and digital solutions to help you thrive in the digital era.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div key={service.title} className="animate-on-scroll" style={{ animationDelay: `${index * 100}ms` }}>
                <ServiceCard icon={service.icon} title={service.title} description={service.description} features={service.features} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="clients" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Clients I've Worked With</h2>
            <p className="text-xl text-neutral-700">Proud to work with amazing clients who trust us with their digital presence.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center justify-center">
            {[
              { name: "MLW", logo: "🏢", url: "https://mlw.mw" }, 
              { name: "DRSH", logo: "🏥", url: "https://drsh.mw" }, 
              { name: "CONSTRATECT", logo: "🏗️", url: "https://constratechtrading.com/" }
            ].map((client, index) => (
              <a 
                key={client.name} 
                href={client.url}
                target="_blank"
                rel="noopener noreferrer"
                className="card p-8 text-center group block hover:scale-105 transform transition-transform" 
              >
                <div className="text-4xl mb-4">{client.logo}</div>
                <h3 className="text-xl font-bold text-neutral-900 group-hover:text-blue-600 transition-colors">{client.name}</h3>
              </a>
            ))}
          </div>
          <div className="mt-12 text-center animate-on-scroll">
            <p className="text-neutral-400 italic">References and samples available on request.</p>
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Mission, Vision & Goal</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="card card-gradient p-8 text-center animate-on-scroll">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Mission</h3>
              <p className="text-neutral-700">
                Our mission is to design and deliver modern, reliable, and user-friendly digital solutions while equipping 
                individuals and organizations with practical IT skills that drive efficiency, innovation, and sustainable growth.
              </p>
            </div>
            <div className="card card-gradient p-8 text-center animate-on-scroll">
              <div className="w-16 h-16 mx-auto mb-6 bg-purple-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">👁️</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Vision</h3>
              <p className="text-neutral-700">
                Building modern systems and shaping the future of technology in Malawi — where every person and organization 
                can access professional digital services and technology skills that make a real difference.
              </p>
            </div>
            <div className="card card-gradient p-8 text-center animate-on-scroll">
              <div className="w-16 h-16 mx-auto mb-6 bg-green-100 rounded-full flex items-center justify-center">
                <span className="text-2xl">🏆</span>
              </div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-4">Goal</h3>
              <p className="text-neutral-700">
                To deliver dependable, well-designed digital solutions and practical training programs that are simple to use, 
                easy to maintain, and perfectly aligned with each client's unique objectives and growth aspirations.
              </p>
            </div>
          </div>
          <div className="text-center animate-on-scroll">
            <h3 className="text-2xl font-bold text-neutral-900 mb-6">Core Values</h3>
            <div className="flex flex-wrap justify-center gap-4">
              {coreValues.map((value) => (
                <span key={value} className="bg-white px-4 py-2 rounded-full text-neutral-700 font-medium shadow-md">{value}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Process</h2>
            <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
              A streamlined approach to deliver exceptional results on time and on budget.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {processSteps.map((step, index) => (
              <div key={step.step} className="text-center animate-on-scroll" style={{ animationDelay: `${index * 100}ms` }}>
                <div className="relative">
                  <div className="w-16 h-16 mx-auto mb-4 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">{step.step}</div>
                  {index < processSteps.length - 1 && <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-blue-200"></div>}
                </div>
                <h3 className="text-xl font-bold text-neutral-900 mb-2">{step.title}</h3>
                <p className="text-neutral-700 text-sm">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">FAQs</h2>
            <p className="text-xl text-neutral-700">Common questions about our services and process.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="card animate-on-scroll" style={{ animationDelay: `${index * 100}ms` }}>
                <button className="w-full p-6 text-left flex justify-between items-center hover:bg-neutral-50 transition-colors" onClick={() => setOpenFaq(openFaq === index ? null : index)}>
                  <h3 className="text-lg font-semibold text-neutral-900">{faq.question}</h3>
                  <svg className={`w-5 h-5 text-neutral-500 transform transition-transform ${openFaq === index ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {openFaq === index && <div className="px-6 pb-6"><p className="text-neutral-600">{faq.answer}</p></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-on-scroll">
            <h2 className="text-4xl font-bold text-neutral-900 mb-4">Contact</h2>
            <p className="text-xl text-neutral-700 max-w-3xl mx-auto">
              Ready to bring your vision to life? Get in touch and let's discuss how we can create something amazing together.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="animate-on-scroll">
              <div className="card p-8">
                <h3 className="text-2xl font-bold text-neutral-900 mb-6">Get in Touch</h3>
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xl">👨‍💻</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">Hope Chirwa</h4>
                      <p className="text-neutral-600">Software Developer & Digital Solutions Specialist</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xl">📍</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">Location</h4>
                      <p className="text-neutral-600">Blantyre, Malawi</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xl">✉️</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">Email</h4>
                      <p className="text-neutral-600">your@email.com</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-blue-600 text-xl">📱</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">Phone</h4>
                      <a href="tel:+265982441133" className="text-neutral-600 hover:text-blue-600 transition-colors">+265 982 441 133</a>
                    </div>
                  </div>
                  <div className="flex items-start space-x-4">
                    <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <span className="text-green-600 text-xl">💬</span>
                    </div>
                    <div>
                      <h4 className="font-semibold text-neutral-900">WhatsApp</h4>
                      <a href="https://wa.me/265884969208" target="_blank" rel="noopener noreferrer" className="text-neutral-600 hover:text-green-600 transition-colors">+265 884 969 208</a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="animate-on-scroll">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-black text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center space-x-3 mb-6">
              <span className="text-3xl">💻</span>
              <span className="text-2xl font-bold">TYLERTECH SCRIBE</span>
            </div>
            <p className="text-neutral-400 mb-6">
              Building confidence, capability, and digital growth in Malawi
            </p>
            <div className="border-t border-neutral-800 pt-6">
              <p className="text-neutral-500 text-sm">© {new Date().getFullYear()} TYLERTECH SCRIBE. All rights reserved.</p>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}