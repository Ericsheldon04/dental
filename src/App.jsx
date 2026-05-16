import { useState, useEffect, useRef } from 'react'
import { motion } from 'motion/react'
import './App.css'
import './mobile.css'
import ScrollVelocity from './ScrollVelocity'
import PixelCard from './PixelCard'
import GooeyNav from './GooeyNav'
import TextCursor from './TextCursor'
import DotGrid from './DotGrid'
import OverlayMenu from './OverlayMenu'

const CONTACT = {
  phone1: '+91 76048 72064',
  phone2: '+91 80984 19920',
  whatsapp1: 'https://wa.me/917604872064',
  whatsapp2: 'https://wa.me/918098419920',
  address: '827/A, Main Road, Kollidam, Gopalasamuthiram, Sirkazhi',
  hours: 'Mon–Sat: 9:00 AM – 7:00 PM · Sun: Closed',
}

const MAP_EMBED = 'https://www.google.com/maps?q=827/A,+Main+Road,+Kollidam,+Gopalasamuthiram,+Sirkazhi&output=embed'

const SERVICES = [
  {
    title: 'General Dentistry',
    desc: 'Comprehensive oral care and routine checkups to maintain a healthy smile for the whole family.',
    image: new URL('./assets/service-general-dentistry.jpg', import.meta.url).href
  },
  {
    title: 'Teeth Cleaning & Scaling',
    desc: 'Professional deep cleaning to remove plaque and tartar, keeping your gums healthy and bright.',
    image: new URL('./assets/service-teeth-cleaning-scaling.jpg', import.meta.url).href
  },
  {
    title: 'Teeth Whitening',
    desc: 'Advanced whitening treatments to restore your smile\'s natural brilliance and brightness.',
    image: new URL('./assets/service-teeth-whitening.jpg', import.meta.url).href
  },
  {
    title: 'Dental Implants',
    desc: 'Permanent, natural-looking tooth replacements that restore function and confidence.',
    image: new URL('./assets/service-dental-implants.jpg', import.meta.url).href
  },
  {
    title: 'Root Canal Treatment',
    desc: 'Pain-free root canal therapy to save your natural tooth and eliminate infection.',
    image: new URL('./assets/service-root-canal-treatment.jpg', import.meta.url).href
  },
  {
    title: 'Orthodontics & Braces',
    desc: 'Precision alignment solutions including braces and clear aligners for a perfect smile.',
    image: new URL('./assets/service-orthodontics-braces.jpg', import.meta.url).href
  },
  {
    title: 'Crowns & Bridges',
    desc: 'Custom-crafted restorations to protect damaged teeth and bridge the gap of missing ones.',
    image: new URL('./assets/service-crowns-bridges.jpg', import.meta.url).href
  },
  {
    title: 'Fillings & Restorations',
    desc: 'Tooth-coloured fillings that seamlessly blend with your natural teeth for a flawless look.',
    image: new URL('./assets/service-fillings-restorations.jpg', import.meta.url).href
  },
  {
    title: 'Pediatric Dentistry',
    desc: 'Gentle, child-friendly dental care designed to build healthy habits from an early age.',
    image: new URL('./assets/service-pediatric-dentistry.jpg', import.meta.url).href
  },
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', handleScroll)

    document.querySelector('.site').classList.add('js-enabled')

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible')
        }
      })
    }, { threshold: 0.1 })

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el))

    return () => {
      window.removeEventListener('scroll', handleScroll)
      observer.disconnect()
    }
  }, [])

  const scrollTo = (id) => {
    const el = document.getElementById(id)
    if (el) {
      const offset = 100
      const bodyRect = document.body.getBoundingClientRect().top
      const elementRect = el.getBoundingClientRect().top
      const elementPosition = elementRect - bodyRect
      const offsetPosition = elementPosition - offset
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  return (
    <div className="site">
      <OverlayMenu isOpen={menuOpen} onClose={() => setMenuOpen(false)} scrollTo={scrollTo} />
      <header className="header ivory-header">
        <div className="header-left">
          <a href="#home" className="brand-ivory" onClick={(e) => { e.preventDefault(); scrollTo('home') }}>
            <img src={new URL('./assets/Untitled design (16).png', import.meta.url).href} alt="Vijaiya Dental" className="logo-img-header" />
          </a>
        </div>

        <nav className="header-nav">
          <GooeyNav
            items={[
              { label: "Home", href: "#home", onClick: (e) => { e.preventDefault(); scrollTo('home') } },
              { label: "About Clinic", href: "#about", onClick: (e) => { e.preventDefault(); scrollTo('about') } },
              { label: "Services", href: "#services", onClick: (e) => { e.preventDefault(); scrollTo('services') } },
              { label: "Contact", href: "#contact", onClick: (e) => { e.preventDefault(); scrollTo('contact') } }
            ]}
            particleCount={12}
            animationTime={500}
            colors={[1, 2, 3, 4]}
          />
        </nav>

        <div className="header-right">
          <button className="btn-menu-trigger" onClick={() => setMenuOpen(true)} aria-label="Open Menu">
            <div className="dots-indicator">
              <span className="dot"></span>
              <span className="dot"></span>
              <span className="dot"></span>
            </div>
          </button>
        </div>
      </header>

      <main>
        <section id="home" className="hero ivory-hero">

          <div className="hero-silk-bg"></div>

          {/* Scattered Typography Layout */}
          <div className="hero-content-wrapper">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.2, ease: "easeOut" }}
              className="hero-text-row row-1"
            >
              <span className="font-thin">Innovative</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.4, ease: "easeOut" }}
              className="hero-text-row row-2"
            >
              <span className="font-bold">Restoration</span>
            </motion.div>

            {/* Central 3D Asset moved inside wrapper for interleaving */}
            <div className="hero-center-asset">
              <img src={new URL('./assets/background-removed-background-removed.png', import.meta.url).href} alt="Premium Dental Implant" />
            </div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1.2, delay: 0.6, ease: "easeOut" }}
              className="hero-text-row row-3"
            >
              <span className="font-light">for</span>
              <span className="font-bold">Confident</span>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              className="hero-text-row row-4"
            >
              <span className="font-bold">Smile</span>
            </motion.div>

          </div>
          {/* Book a Consultation Button */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="hero-cta-box"
          >
            <a href={CONTACT.whatsapp1} target="_blank" rel="noopener noreferrer" className="btn-ivory-pill">
              Book a Consultation
            </a>
          </motion.div>

          <div className="hero-bottom-left">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, delay: 1 }}
              className="hero-stats-glass"
            >
              <div className="hero-stats">
                <div className="stat-item">
                  <span className="stat-icon">✦</span>
                  <span className="stat-value">1350+</span>
                  <p className="stat-desc">
                    Patients came to us with complex dental problems, restored with an individualized treatment plan, achieving a healthy smile and comfort.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Accents */}
          <div className="hero-accent accent-1">✦</div>
          <div className="hero-accent accent-2">▲</div>

        </section>

        <div className="scroll-velocity-section">
          <ScrollVelocity
            texts={[
              'Precision • Aesthetics • Care • Innovation • Implants • Whitening •',
              'Root Canal • Braces • Pediatric • Crowns • Scaling • General •'
            ]}
            velocity={80}
            className="scroll-velocity-text"
            numCopies={4}
            damping={50}
            stiffness={400}
          />
        </div>

        <section id="services" className="section section-ivory">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">Expertise</span>
              <h2 className="section-title">Clinical <strong>Solutions</strong></h2>
            </div>
            <div className="grid grid-services">
              {SERVICES.map((s, i) => (
                <PixelCard key={i} variant="ivory" className="reveal">
                  <div className="service-card-inner">
                    <div className="service-img">
                      <img src={s.image} alt={s.title} />
                    </div>
                    <div className="service-info">
                      <div className="service-top">
                        <span className="service-num">0{i + 1}</span>
                        <h3 className="service-title">{s.title}</h3>
                      </div>
                      <p>{s.desc}</p>

                    </div>
                  </div>
                </PixelCard>
              ))}
            </div>
          </div>
        </section>

        <section id="about" className="section section-ivory">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">Environment</span>
              <h2 className="section-title">Clinical <strong>Gallery</strong></h2>
            </div>

            <div className="gallery-grid">
              {[2, 3, 4, 5, 6, 7].map((num) => (
                <div key={num} className={`gallery-item item-${num} reveal`}>
                  <img
                    src={new URL(`./assets/${num}.jpeg`, import.meta.url).href}
                    alt={`Clinic Gallery ${num}`}
                  />

                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="contact" className="section section-contact">
          <div className="container">
            <div className="contact-premium-wrapper reveal">
              <div className="contact-visual">
                <img src={new URL('./assets/2.jpeg', import.meta.url).href} alt="Clinic Interior" className="contact-bg-img" />
                <div className="contact-visual-overlay"></div>
                <div className="contact-tag-floating">CLINIC AMBIANCE</div>
              </div>

              <div className="contact-card-ivory">
                <span className="section-tag">Connection</span>
                <h2 className="section-title">Visit us</h2>
                <p className="contact-intro">Experience the future of dental care in our premium research facility.</p>

                <div className="contact-details-list">
                  <div className="contact-row">
                    <div className="contact-icon-box">📍</div>
                    <div className="contact-row-text">
                      <label>Location</label>
                      <p>{CONTACT.address}</p>
                    </div>
                  </div>

                  <div className="contact-row">
                    <div className="contact-icon-box">📞</div>
                    <div className="contact-row-text">
                      <label>Contact</label>
                      <p><a href={`tel:${CONTACT.phone1.replace(/\s+/g, '')}`} className="contact-link">{CONTACT.phone1}</a></p>
                      <p><a href={`tel:${CONTACT.phone2.replace(/\s+/g, '')}`} className="contact-link">{CONTACT.phone2}</a></p>
                    </div>
                  </div>

                  <div className="contact-row">
                    <div className="contact-icon-box">🕒</div>
                    <div className="contact-row-text">
                      <label>Availability</label>
                      <p>{CONTACT.hours}</p>
                    </div>
                  </div>
                </div>

                <div className="contact-actions">
                  <a href={CONTACT.whatsapp1} target="_blank" rel="noopener noreferrer" className="btn-contact-main">Book Appointment</a>
                  <a href="https://maps.app.goo.gl/aRGgAmyue1WrjofU7" target="_blank" rel="noopener noreferrer" className="btn-contact-secondary">Get Directions</a>
                </div>
              </div>
            </div>

            <div className="contact-map-full reveal">
              <iframe title="map" src={MAP_EMBED} loading="lazy" width="100%" height="450px" style={{ border: 0 }} />
            </div>
          </div>
        </section>
      </main>

      <footer className="footer-ivory">
        <div className="container">
          <div className="footer-grid">
            <div className="footer-col-brand">
              <div className="footer-brand">
                <img src={new URL('./assets/Untitled design (16).png', import.meta.url).href} alt="Vijaiya Dental" className="logo-img-footer" />
              </div>
              <p className="footer-motto">Experience the future of dental care in our premium research facility.</p>
            </div>

            <div className="footer-col-info">
              <div className="footer-info-item">
                <label>Location</label>
                <p>{CONTACT.address}</p>
              </div>

              <div className="footer-info-item">
                <label>Availability</label>
                <p>Mon–Sat: 9:00 AM – 7:00 PM · Sun: Closed</p>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Vijaiya Dental. Designed by <a href="https://www.rpntechworld.com/" target="_blank" rel="noopener noreferrer" style={{ color: 'inherit', textDecoration: 'underline' }}>RPN Tech World</a></p>
            <div className="footer-links">
              <a href="#">Privacy</a>
              <a href="#">Terms</a>

            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
