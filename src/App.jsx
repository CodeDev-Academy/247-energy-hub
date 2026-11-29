import { useState, useEffect } from 'react'
import './App.css'

const YEAR = new Date().getFullYear()

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [form, setForm] = useState({ name: '', phone: '', property: '', message: '' })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  const handleFormChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const lines = [
      'Hello 247 Energy Hub, I would like a quote.',
      `Name: ${form.name}`,
      form.phone ? `Phone: ${form.phone}` : '',
      form.property ? `Property: ${form.property}` : '',
      form.message ? `Details: ${form.message}` : '',
    ].filter(Boolean)
    const url = `https://wa.me/2348167984003?text=${encodeURIComponent(lines.join('\n'))}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const testimonials = [
    {
      text: "I actually can't remember when last it was I switched on my generator after I started using 24/7 solar inverter solution.",
      author: 'Janet Samuel',
      role: 'Homeowner, Abuja',
    },
    {
      text: 'They are the best power solution company. Professional team and their installation is actually very neat.',
      author: 'Captured Media',
      role: 'Business client',
    },
    {
      text: 'We were well supported throughout the process and felt confident that we were making the right choice.',
      author: 'Chimdi Okolo',
      role: 'Homeowner',
    },
  ]

  return (
    <div className="app">
      <a href="#top" className="skip-link">Skip to content</a>

      <header className={`nav ${scrolled ? 'nav--scrolled' : ''}`}>
        <div className="wrap">
          <a href="#top" className="nav__mark" onClick={(e) => { e.preventDefault(); scrollToSection('top') }}>
            <img src="/assets/logo.jpg" alt="247 Energy Hub" />
            <span>247 Energy Hub</span>
          </a>
          <nav className="nav__links" aria-label="Main">
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Services</a>
            <a href="#packages" onClick={(e) => { e.preventDefault(); scrollToSection('packages') }}>Packages</a>
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToSection('work') }}>Work</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a>
            <a href="#quote" className="btn btn--primary" onClick={(e) => { e.preventDefault(); scrollToSection('quote') }}>Get a quote</a>
          </nav>
          <button className="nav__menu" aria-label="Menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
            <span className={menuOpen ? 'open' : ''}></span>
          </button>
        </div>
        {menuOpen && (
          <div className="nav__panel">
            <a href="#services" onClick={(e) => { e.preventDefault(); scrollToSection('services') }}>Services</a>
            <a href="#packages" onClick={(e) => { e.preventDefault(); scrollToSection('packages') }}>Packages</a>
            <a href="#work" onClick={(e) => { e.preventDefault(); scrollToSection('work') }}>Work</a>
            <a href="#about" onClick={(e) => { e.preventDefault(); scrollToSection('about') }}>About</a>
            <a href="#quote" onClick={(e) => { e.preventDefault(); scrollToSection('quote') }}>Get a quote</a>
          </div>
        )}
      </header>

      <main>
        <section id="top" className="hero">
          <picture className="hero__bg" data-phone-fill>
            <source media="(max-width: 1023px)" srcSet="/assets/img/photo-f64155270-780x1690.webp 780w" sizes="100vw" />
            <img
              src="/assets/img/photo-f64155270.webp"
              srcSet="/assets/img/photo-f64155270-500.webp 500w, /assets/img/photo-f64155270-960.webp 960w, /assets/img/photo-f64155270-1280.webp 1280w, /assets/img/photo-f64155270.webp 1920w"
              sizes="100vw"
              width="1920"
              height="1280"
              alt="Two installers lifting a solar panel onto a red roof"
              fetchPriority="high"
              decoding="async"
              data-source="stand-in"
              data-subject="installer"
            />
          </picture>
          <div className="hero__scrim" aria-hidden="true"></div>
          <div className="wrap hero__inner">
            <div className="hero__copy">
              <div className="badge badge--light hero-rise">
                <span className="dot" aria-hidden="true"></span>
                5.0 stars · 24 Google reviews
              </div>
              <h1 className="hero-rise">Solar power installed for Nigerian homes &amp; businesses</h1>
              <p className="hero__lead hero-rise">Stop relying on generators. We design and install solar, inverter and battery systems in Abuja — with neat work and real support.</p>
              <div className="hero__actions hero-rise">
                <a href="#quote" className="btn btn--primary" onClick={(e) => { e.preventDefault(); scrollToSection('quote') }}>Get a quote</a>
                <a href="https://wa.me/2348167984003" target="_blank" rel="noopener noreferrer" className="btn btn--outline-light">Chat on WhatsApp</a>
              </div>
            </div>
            <div className="hero__pills hero-rise" aria-label="What you get">
              <span>25-year panel warranty</span>
              <span>Certified installers</span>
              <span>Free energy consultation</span>
            </div>
          </div>
        </section>

        <section className="section trust-section" aria-label="Trust indicators">
          <div className="wrap">
            <h2 className="sr-only">Why choose 247 Energy Hub</h2>
            <div className="trust-grid">
              <div className="trust-badge">
                <div className="trust-badge__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>
                </div>
                <div className="trust-badge__body">
                  <h3>Warranty covered</h3>
                  <p>Equipment and installation backed by solid warranty terms.</p>
                </div>
              </div>
              <div className="trust-badge">
                <div className="trust-badge__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" /><polyline points="22 4 12 14.01 9 11.01" /></svg>
                </div>
                <div className="trust-badge__body">
                  <h3>Certified installers</h3>
                  <p>Experienced technicians who follow safety and quality standards.</p>
                </div>
              </div>
              <div className="trust-badge">
                <div className="trust-badge__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                </div>
                <div className="trust-badge__body">
                  <h3>Free consultation</h3>
                  <p>Talk through your power needs and get a tailored system design.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="services" className="section section--surface">
          <div className="wrap">
            <div className="section-head">
              <p className="section-tag">What we do</p>
              <h2>End-to-end energy solutions</h2>
            </div>
            <div className="services-grid">
              <article className="service-card">
                <div className="service-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><circle cx="12" cy="12" r="5" /><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" /></svg>
                </div>
                <h3>Solar panels</h3>
                <p>Roof and ground-mounted systems sized to your daily power use.</p>
              </article>
              <article className="service-card service-card--featured">
                <div className="service-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><rect x="2" y="7" width="20" height="10" rx="2" /><path d="M7 10v4M10 9v6M13 10v4M16 9v6" /></svg>
                </div>
                <h3>Inverters &amp; batteries</h3>
                <p>Backup power that switches automatically when the grid goes down.</p>
              </article>
              <article className="service-card">
                <div className="service-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h3l2.5 3h5L17 17h3a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="12" r="3" /></svg>
                </div>
                <h3>CCTV systems</h3>
                <p>Security cameras for homes, offices and commercial properties.</p>
              </article>
              <article className="service-card">
                <div className="service-card__icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
                </div>
                <h3>Maintenance</h3>
                <p>Cleaning, checks and repairs to keep your system at full output.</p>
              </article>
            </div>
          </div>
        </section>

        <section id="packages" className="section packages-section">
          <div className="wrap packages-grid">
            <div className="packages-media">
              <img
                src="/assets/img/photo-f99436216-960.webp"
                srcSet="/assets/img/photo-f99436216-500.webp 500w, /assets/img/photo-f99436216-960.webp 960w, /assets/img/photo-f99436216.webp 1280w"
                sizes="(max-width: 1023px) 100vw, 50vw"
                width="1280"
                height="1707"
                alt="Hybrid inverter and battery bank installed on a wall"
                loading="lazy"
                decoding="async"
                data-source="stand-in"
                data-subject="inverter"
              />
            </div>
            <div className="packages-body">
              <p className="section-tag">Solar packages</p>
              <h2>Solar packages for homes and offices</h2>
              <p className="section-lead">A complete system — inverter, panels, batteries, wiring and installation — sized for how you actually live.</p>
              <div className="package-card">
                <span className="package-card__tag">Most requested</span>
                <h3>Family Home Package</h3>
                <p>Keeps lights, fans, TV, fridge and a small AC running when the grid goes off.</p>
                <ul className="package-list">
                  <li>3.5kVA hybrid inverter</li>
                  <li>6 × 550W solar panels</li>
                  <li>2 × 200Ah batteries</li>
                  <li>Installation, wiring and testing</li>
                  <li>After-sales support</li>
                </ul>
                <a href="#quote" className="btn btn--primary btn--full" onClick={(e) => { e.preventDefault(); scrollToSection('quote') }}>Request this package</a>
              </div>
              <p className="packages-note">Need something bigger? We design custom systems for offices and commercial buildings.</p>
            </div>
          </div>
        </section>

        <section id="process" className="section process-section">
          <div className="wrap">
            <div className="section-head">
              <p className="section-tag">How it works</p>
              <h2>Installation, step by step</h2>
            </div>
            <div className="process-grid">
              <div className="process-step">
                <span className="process-step__num">01</span>
                <span className="process-step__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>
                </span>
                <h3>Consultation</h3>
                <p>Tell us about your property, power bills and what you want to run off solar.</p>
              </div>
              <div className="process-step">
                <span className="process-step__num">02</span>
                <span className="process-step__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 2h6a2 2 0 0 1 2 2v1H7V4a2 2 0 0 1 2-2z" /><rect x="4" y="5" width="16" height="17" rx="2" /><path d="M8 12h8M8 16h5" /></svg>
                </span>
                <h3>Site assessment</h3>
                <p>We visit your location, check your roof or space, and design the right system size.</p>
              </div>
              <div className="process-step">
                <span className="process-step__num">03</span>
                <span className="process-step__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" /></svg>
                </span>
                <h3>Installation &amp; support</h3>
                <p>Our team installs, tests and hands over a system that works — with after-sales support.</p>
              </div>
            </div>
          </div>
        </section>

        <section id="work" className="section section--surface">
          <div className="wrap">
            <div className="section-head">
              <p className="section-tag">Recent work</p>
              <h2>Installations across Nigeria</h2>
            </div>
            <div className="work-grid">
              <div className="work-card">
                <div className="work-card__frame">
                  <img
                    src="/assets/img/photo-f194792692.webp"
                    srcSet="/assets/img/photo-f194792692-500.webp 500w, /assets/img/photo-f194792692-960.webp 960w, /assets/img/photo-f194792692.webp 1280w"
                    sizes="(max-width: 639px) 100vw, 33vw"
                    width="1280"
                    height="960"
                    alt="Ground-mounted solar panel array"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="work-card">
                <div className="work-card__frame">
                  <img
                    src="/assets/img/photo-f82528011.webp"
                    srcSet="/assets/img/photo-f82528011-500.webp 500w, /assets/img/photo-f82528011-960.webp 960w, /assets/img/photo-f82528011.webp 1280w"
                    sizes="(max-width: 639px) 100vw, 33vw"
                    width="1280"
                    height="853"
                    alt="Solar panel fitted to a corrugated roof"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
              <div className="work-card">
                <div className="work-card__frame">
                  <img
                    src="/assets/img/photo-f187316602-960.webp"
                    srcSet="/assets/img/photo-f187316602-500.webp 500w, /assets/img/photo-f187316602-960.webp 960w"
                    sizes="(max-width: 639px) 100vw, 33vw"
                    width="960"
                    height="707"
                    alt="Installers working around a solar panel and inverter"
                    loading="lazy"
                    decoding="async"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="about" className="section about-section">
          <div className="wrap about-grid">
            <div className="about-media">
              <img
                src="/assets/team.webp"
                width="480"
                height="640"
                alt="The 247 Energy Hub team in Abuja"
                loading="lazy"
                decoding="async"
              />
            </div>
            <div className="about-text">
              <p className="section-tag">About us</p>
              <h2>Abuja's trusted solar installer</h2>
              <p>247 Energy Hub is a women-owned solar and inverter company based in Gwarinpa, Abuja. We handle system design, equipment supply, installation and after-sales support.</p>
              <p>Every installation is neat, every system is explained, and we stay reachable when you need help.</p>
              <div className="about-stats">
                <div>
                  <strong>5.0</strong>
                  <span>Google rating</span>
                </div>
                <div>
                  <strong>24+</strong>
                  <span>Reviews</span>
                </div>
                <div>
                  <strong>Abuja</strong>
                  <span>Service area</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="impact" className="section impact-section">
          <div className="wrap">
            <p className="section-tag">Our impact</p>
            <h2>Powering Abuja, one installation at a time</h2>
            <div className="impact-grid">
              <div className="impact-card">
                <strong>24</strong>
                <span>Google reviews</span>
              </div>
              <div className="impact-card">
                <strong>5.0</strong>
                <span>Average Google rating</span>
              </div>
              <div className="impact-card">
                <strong>24/7</strong>
                <span>Support available</span>
              </div>
              <div className="impact-card">
                <strong>Free</strong>
                <span>Consultation and quote</span>
              </div>
            </div>
          </div>
        </section>

        <section id="areas" className="section areas-section">
          <div className="wrap">
            <div className="section-head">
              <p className="section-tag">Service area</p>
              <h2>We cover Abuja and surrounding areas</h2>
            </div>
            <div className="areas-grid">
              <div className="area-item">Gwarinpa</div>
              <div className="area-item">Wuse</div>
              <div className="area-item">Maitama</div>
              <div className="area-item">Asokoro</div>
              <div className="area-item">Jabi</div>
              <div className="area-item">Utako</div>
              <div className="area-item">Lugbe</div>
              <div className="area-item">Kubwa</div>
              <div className="area-item">Jukwoyi</div>
              <div className="area-item">Nyanya</div>
              <div className="area-item">Mararaba</div>
              <div className="area-item">And more</div>
            </div>
          </div>
        </section>

        <section id="faq" className="section section--surface">
          <div className="wrap faq-layout">
            <div className="section-head">
              <p className="section-tag">FAQ</p>
              <h2>Common questions</h2>
              <p className="faq-aside">Still unsure? Call <a href="tel:+2348167984003">0816 798 4003</a>.</p>
            </div>
            <div className="faq-list">
              <details className="faq-item">
                <summary>How long does installation take?</summary>
                <p>Most residential installations are completed within 2 to 5 days, depending on system size and roof access.</p>
              </details>
              <details className="faq-item">
                <summary>What maintenance does a solar system need?</summary>
                <p>Panels should be cleaned every few months, and the inverter and batteries checked periodically. We offer maintenance packages.</p>
              </details>
              <details className="faq-item">
                <summary>Will solar power my whole house?</summary>
                <p>It depends on your energy use and roof space. During consultation we design a system that matches the appliances you want to run.</p>
              </details>
              <details className="faq-item">
                <summary>Do you offer warranty?</summary>
                <p>Yes. Equipment comes with manufacturer warranty, and our installation work is covered too. We explain every warranty detail before you pay.</p>
              </details>
              <details className="faq-item">
                <summary>Can I pay in instalments?</summary>
                <p>We can discuss flexible payment options during your quote. Every project is different, so we tailor the plan to your budget.</p>
              </details>
            </div>
          </div>
        </section>

        <Statement />

        <section id="testimonials" className="section section--surface">
          <div className="wrap">
            <div className="section-head">
              <p className="section-tag">Testimonials</p>
              <h2>Clients who switched to solar</h2>
            </div>
            <div className="testimonials-grid">
              {testimonials.map((t) => (
                <div className="testimonial-card" key={t.author}>
                  <div className="stars">★★★★★</div>
                  <p>"{t.text}"</p>
                  <div className="testimonial-author">
                    <strong>{t.author}</strong>
                    <span>{t.role}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="quote" className="section quote-section">
          <div className="wrap quote-wrap">
            <div className="quote-box">
              <p className="section-tag">Get started</p>
              <h2>Request a free quote</h2>
              <p className="section-lead">Tell us about your property and power needs. We will recommend the right system and send a tailored estimate.</p>
              <form className="quote-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="name">Full name</label>
                    <input id="name" name="name" type="text" autoComplete="name" value={form.name} onChange={handleFormChange} required />
                  </div>
                  <div className="field">
                    <label htmlFor="phone">Phone number</label>
                    <input id="phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={handleFormChange} />
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="property">Property type</label>
                  <select id="property" name="property" value={form.property} onChange={handleFormChange}>
                    <option value="">Select one</option>
                    <option value="Home">Home</option>
                    <option value="Office">Office</option>
                    <option value="Commercial">Commercial</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="message">What do you need power for?</label>
                  <textarea id="message" name="message" rows="4" value={form.message} onChange={handleFormChange}></textarea>
                </div>
                <button type="submit" className="btn btn--primary btn--full">Request a quote</button>
                <p className="form-note">This opens WhatsApp with your details filled in. No account needed.</p>
                <p className="form-call">Prefer to talk? <a href="tel:+2348167984003">Call 0816 798 4003</a></p>
              </form>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" id="contact">
        <div className="wrap footer-grid">
          <div className="footer-brand">
            <span className="footer-mark"><img src="/assets/logo.jpg" alt="" /> 247 Energy Hub</span>
            <p>Plot 106, 4th Avenue, Gwarinpa, Abuja</p>
            <p><a href="tel:+2348167984003">0816 798 4003</a></p>
          </div>
          <div className="footer-links">
            <a href="https://web.facebook.com/247energyhub/" target="_blank" rel="noopener noreferrer">Facebook</a>
            <a href="https://www.instagram.com/247energyhub/" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href="https://maps.app.goo.gl/4CNRxVKAptsjQ4n37" target="_blank" rel="noopener noreferrer">Google Maps</a>
          </div>
          <div className="footer-bottom">
            <p className="footer-legal">© <span suppressHydrationWarning>{YEAR}</span> 247 Energy Hub. All rights reserved.</p>
            <details className="footer-credits">
              <summary>Photo credits</summary>
              <p>
                Photographs via Wikimedia Commons:{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Solar_instalation_techinicians.jpg" target="_blank" rel="noopener noreferrer">SAgbley</a> and{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Solar_Installation_in_Kenya.jpg" target="_blank" rel="noopener noreferrer">PowerAfricaSolar</a> (CC BY-SA 4.0),{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Solar-panel-on-the-roof-of-an-ancient-house-in-abeokuta.jpg" target="_blank" rel="noopener noreferrer">S.aderogba</a> (CC BY-SA 4.0),{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Solar_photovoltaic_panels_in_Irawo,_Atisbo,_Oyo_State,_Nigeria.jpg" target="_blank" rel="noopener noreferrer">NigerianScribe</a> and{' '}
                <a href="https://commons.wikimedia.org/wiki/File:Men_working_on_the_solar_panel_02.jpg" target="_blank" rel="noopener noreferrer">Ngostary2k</a> (CC0). Images resized and cropped.
              </p>
            </details>
          </div>
        </div>
      </footer>
    </div>
  )
}

function Statement() {
  return (
    <section id="statement" className="section section--statement">
      <div className="wrap statement-grid">
        <p className="statement">
          Reliable solar power for <span className="accent-word">Nigerian</span> homes and businesses.
        </p>
        <div className="statement-aside">
          <p>We design, install and maintain solar and inverter systems — and we stay reachable long after the switch-on.</p>
          <a
            href="#quote"
            className="statement-link"
            onClick={(e) => {
              e.preventDefault()
              document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
            }}
          >
            Request a free quote <span aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  )
}

export default App
