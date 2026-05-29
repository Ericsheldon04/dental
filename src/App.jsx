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
import ScrollSequence from './ScrollSequence'

const CONTACT = {
  phone1: '+91 76048 72064',
  phone2: '+91 80984 19920',
  whatsapp1: 'https://wa.me/917604872064',
  whatsapp2: 'https://wa.me/918098419920',
  address: '827/A, Main Road, Kollidam, Mayiladuthurai District.',
  hours: 'Mon–Sat: 9:00 AM – 7:00 PM · Sun: Closed',
}

const MAP_EMBED = 'https://www.google.com/maps?q=827/A,+Main+Road,+Kollidam,+Gopalasamuthiram,+Sirkazhi&output=embed'

const SERVICES = [
  {
    title: 'Teeth Cleaning & Polishing',
    desc: 'Professional deep cleaning and polishing to remove stubborn plaque, tartar, and surface stains, restoring a healthy shine.',
    image: new URL('./assets/service-teeth-cleaning-scaling.jpg', import.meta.url).href
  },
  {
    title: 'Root Canal Treatment',
    desc: 'Advanced painless root canal therapy designed to save infected or damaged teeth and completely restore oral health.',
    image: new URL('./assets/service-root-canal-treatment.jpeg', import.meta.url).href
  },
  {
    title: 'Braces Treatment (Ceramic & Metal)',
    desc: 'Traditional metal and aesthetic ceramic braces to correct misaligned teeth and achieve a beautifully aligned, confident smile.',
    image: new URL('./assets/service-orthodontics-braces.jpg', import.meta.url).href
  },
  {
    title: 'Invisible Aligners',
    desc: 'Modern, custom-made clear aligners that discreetly and comfortably straighten teeth without metal brackets or wires.',
    image: new URL('./assets/service-invisible-aligners.png', import.meta.url).href
  },
  {
    title: 'Cavity Fillings',
    desc: 'Durable, tooth-colored composite restorations that seamlessly blend with your natural teeth to repair and protect from decay.',
    image: new URL('./assets/service-fillings-restorations.jpg', import.meta.url).href
  },
  {
    title: 'Advanced Gum Treatment',
    desc: 'Specialized periodontal care to treat gum inflammation, prevent disease progression, and ensure strong, healthy supporting tissues.',
    image: new URL('./assets/service-gum-treatment.png', import.meta.url).href
  },
  {
    title: 'Wisdom Teeth Removal',
    desc: 'Safe, gentle, and comfortable surgical extraction of impacted or problematic wisdom teeth to relieve pain and prevent crowding.',
    image: new URL('./assets/service-wisdom-teeth.png', import.meta.url).href
  },
  {
    title: 'Pediatric Dental Care',
    desc: 'Specialized, gentle dental care designed for children — from routine checkups and fluoride treatments to behavior management, ensuring a comfortable, fear-free experience for every young patient.',
    image: new URL('./assets/service-pediatric-dental-care.png', import.meta.url).href
  }
]
const SPECIALISTS = [
  {
    name: 'Dr. Sriram Ravi, BDS, MDS.',
    title: 'Conservative Dentistry & Endodontist',
    bracket: 'Consultant Root Canal Specialist',
    role: 'Clinic Head, Vijaya\'s Dental Care',
    isHead: true,
    expertise: [
      'Painless root canal treatment',
      'Digital smile designing',
      'Teeth whitening procedures',
      'Dental Crown & Bridges procedures'
    ]
  },
  {
    name: 'Dr. Ramez Rahman, MDS.',
    title: 'Implantologist, Oral & Maxillofacial Surgeon',
    qualification: 'MDS',
    isHead: false,
    expertise: [
      'Conventional & Advanced Implant treatment',
      'Orthognathic surgery',
      'Facial cosmetic surgery'
    ]
  },
  {
    name: 'Dr. Arun, MDS',
    title: 'Orthodontist & Dentofacial Orthopaedics',
    qualification: 'MDS',
    isHead: false,
    expertise: [
      'Aligners',
      'Fixed orthodontic braces',
      'Lingual orthodontics',
      'Invisalign'
    ]
  },
  {
    name: 'Dr. Vetha Gayathiry, MDS',
    title: 'Endodontist',
    bracket: 'ENDODONTIST',
    qualification: 'MDS',
    isHead: false,
    expertise: [
      'Painless Root Canal treatment',
      'Smile Designing',
      'Aesthetic Ceramic Veneering'
    ]
  },
  {
    name: 'Dr. Chandra Kantha, MDS',
    title: 'Pediatric Dentist',
    qualification: 'MDS',
    isHead: false,
    expertise: [
      'Dental trauma management',
      'Advanced Behavior management including sedation and general anesthesia'
    ]
  }
]

const TESTIMONIALS = [
  {
    name: 'Ramanathan K.',
    rating: 5,
    date: '1 week ago',
    text: 'Dr. Sriram Ravi is an absolute genius! I was extremely nervous about getting a root canal, but his painless root canal treatment was completely comfortable and stress-free. The clinic has state-of-the-art facilities and a very premium atmosphere.',
    avatar: 'R'
  },
  {
    name: 'Shalini Devi',
    rating: 5,
    date: '3 weeks ago',
    text: 'I got my invisible aligners done by Dr. Arun, and the results are amazing. The entire process was digitized and smooth. Highly recommend Vijaya\'s Dental Care for their advanced treatments and premium aesthetics!',
    avatar: 'S'
  },
  {
    name: 'Dr. Ananthakrishnan',
    rating: 5,
    date: '1 month ago',
    text: 'Extremely professional team of specialists. Dr. Ramez Rahman did my implant treatment with absolute precision and no discomfort. This is easily the most advanced aesthetic and root canal center in the Kollidam region.',
    avatar: 'A'
  },
  {
    name: 'Priyanka Mohan',
    rating: 5,
    date: '2 months ago',
    text: 'The absolute best experience! Dr. Vetha Gayathiry did a smile designing procedure for me and it was spectacular. They are very detailed, gentle, and the customer care is top-notch.',
    avatar: 'P'
  }
]

function App() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const heroRef = useRef(null)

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
              { label: "Specialists", href: "#specialists", onClick: (e) => { e.preventDefault(); scrollTo('specialists') } },
              { label: "Services", href: "#services", onClick: (e) => { e.preventDefault(); scrollTo('services') } },
              { label: "Gallery", href: "#about", onClick: (e) => { e.preventDefault(); scrollTo('about') } },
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
        <section id="home" className="hero-scroll-container" ref={heroRef}>
          <div className="hero ivory-hero hero-sticky-element">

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

              {/* Central 3D Asset now renders interactive scroll-driven canvas! */}
              <div className="hero-center-asset">
                <ScrollSequence scrollContainerRef={heroRef} />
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

          </div>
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

        <section id="specialists" className="section section-ivory">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">Doctors</span>
              <h2 className="section-title">Our <strong>Specialists</strong></h2>
            </div>

            <div className="grid-specialists">
              {SPECIALISTS.map((doc, idx) => (
                <div
                  key={idx}
                  className={`specialist-card ${doc.isHead ? 'specialist-card-head' : ''} reveal`}
                >
                  <PixelCard variant="ivory" noFocus={true}>
                    <div className="specialist-card-inner">
                      <div className="specialist-header-box">
                        <div className="specialist-role-badge">
                          {doc.isHead ? doc.role : 'Specialist'}
                        </div>
                        <h3 className="specialist-name">{doc.name}</h3>
                        <p className="specialist-title">{doc.title}</p>
                        {doc.bracket && <p className="specialist-bracket">[{doc.bracket}]</p>}
                        {doc.qualification && (
                          <p className="specialist-qualification">
                            Qualification: {doc.qualification}
                          </p>
                        )}
                      </div>
                      <div className="specialist-body-box">
                        <label>Clinical Expertise</label>
                        <ul className="specialist-expertise-list">
                          {doc.expertise.map((exp, expIdx) => (
                            <li key={expIdx}>{exp}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </PixelCard>
                </div>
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

        <section id="testimonials" className="section section-ivory">
          <div className="container">
            <div className="section-header reveal">
              <span className="section-tag">Reviews</span>
              <h2 className="section-title">Patient <strong>Testimonials</strong></h2>
            </div>

            <div className="testimonials-grid">
              {TESTIMONIALS.map((t, idx) => (
                <div key={idx} className="testimonial-card reveal">
                  <div className="testimonial-top">
                    <div className="testimonial-avatar">{t.avatar}</div>
                    <div className="testimonial-meta">
                      <h4 className="testimonial-name">{t.name}</h4>
                      <span className="testimonial-date">{t.date}</span>
                    </div>
                    <div className="google-logo-badge">
                      <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" />
                    </div>
                  </div>
                  <div className="testimonial-rating">
                    {'★'.repeat(t.rating)}
                  </div>
                  <p className="testimonial-text">"{t.text}"</p>
                </div>
              ))}
            </div>

            <div className="testimonials-cta reveal">
              <div className="google-reviews-summary">
                <span className="rating-num">5.0</span>
                <span className="stars">★★★★★</span>
                <span className="count">based on Google Reviews</span>
              </div>
              <a
                href="https://maps.app.goo.gl/aRGgAmyue1WrjofU7"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-google-review"
              >
                <img src="https://upload.wikimedia.org/wikipedia/commons/c/c1/Google_%22G%22_logo.svg" alt="Google" className="btn-g-logo" />
                Write a Google Review
              </a>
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
