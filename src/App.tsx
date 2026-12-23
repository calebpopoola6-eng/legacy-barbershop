import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowDownRight, ArrowUp, ArrowUpRight, Clock3, MapPin, Menu, Navigation, Phone, X } from 'lucide-react'
import { MotionConfig } from 'framer-motion'
import { Brand, CallButton, Dialog, Kicker, Reveal } from './components/Design'
import { Hero } from './components/Hero'
import { Services } from './components/Portfolio'
import { business, directions, googleMap, jsonLd, telephone } from './site'

const sections = ['Home', 'About', 'Services', 'Contact']

function Header() {
  const [solid, setSolid] = useState(false)
  const [current, setCurrent] = useState('Home')
  const [expanded, setExpanded] = useState(false)
  const close = useCallback(() => setExpanded(false), [])

  useEffect(() => {
    const elements = sections.map(label => document.getElementById(label.toLowerCase()))
    const update = () => {
      setSolid(window.scrollY > 32)
      let index = 0
      elements.forEach((el, i) => { if (el && el.getBoundingClientRect().top <= window.innerHeight * .36) index = i })
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 8) index = sections.length - 1
      setCurrent(sections[index])
    }
    // Only explicit section jumps get the blade wipe. Wheel, touch and the scroll hint stay native.
    const jump = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return
      const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="#"]') : null
      const root = document.documentElement
      if (!link || link.matches('.scroll-hint,.skip') || !document.startViewTransition || root.dataset.cut || matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const section = elements.find(el => el?.id === link.hash.slice(1))
      if (!section) return
      const top = section.getBoundingClientRect().top
      if (Math.abs(top) < 94) return
      event.preventDefault()
      root.dataset.cut = top > 0 ? 'down' : 'up'
      const transition = document.startViewTransition(() => {
        if (location.hash !== link.hash) history.pushState(null, '', link.hash)
        section.scrollIntoView({ behavior:'instant', block:'start' })
        section.tabIndex = -1
        section.focus({ preventScroll:true })
        update()
      })
      transition.finished.finally(() => { delete root.dataset.cut })
    }
    update()
    document.addEventListener('click', jump)
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      document.removeEventListener('click', jump)
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  const links = (mobile = false) => sections.map(section => (
    <a key={section} href={`#${section.toLowerCase()}`}
      aria-current={current === section ? 'location' : undefined}
      onClick={() => { if (mobile) close() }}>
      {section}{mobile && <ArrowDownRight aria-hidden="true" size={24} strokeWidth={1.2} />}
    </a>
  ))

  return <>
    <header className={`site-header ${solid ? 'solid' : ''}`}>
      <div className="nav-row flex items-center justify-between">
        <Brand />
        <nav className="main-nav flex items-center" aria-label="Main navigation">{links()}</nav>
        <div className="flex items-center gap-5">
          <a className="header-phone inline-flex items-center justify-center" href={telephone} aria-label={`Call Legacy Barbershop at ${business.phone}`}>
            <Phone size={16} strokeWidth={1.7} aria-hidden="true" /><span>{business.phone}</span>
          </a>
          <button className="menu-toggle" aria-label="Open navigation" aria-haspopup="dialog" aria-expanded={expanded} onClick={() => setExpanded(true)}>
            <Menu size={28} strokeWidth={1.45} aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
    {expanded && <Dialog className="mobile-menu" title="Navigation" close={close}>
      <div className="flex justify-between items-center"><Brand onClick={close} /><button className="circle-button" aria-label="Close navigation" onClick={close}><X /></button></div>
      <nav aria-label="Mobile navigation" className="mobile-links flex flex-col">{links(true)}</nav>
      <CallButton />
    </Dialog>}
  </>
}

function About() {
  return <section id="about" aria-labelledby="about-heading" className="about page-section">
    <div className="wrap about-layout grid items-center">
      <Reveal delay={.08} className="about-copy">
        <Kicker>About Legacy</Kicker>
        <h2 id="about-heading">More than a<br />haircut. <em>A legacy.</em></h2>
        <div className="body-copy">
          <p>Legacy Barbershop is a neighborhood shop on North Main Street in Conroe, Texas. It’s a place to settle into the chair, talk through your cut, and feel at home.</p>
          <p>We bring traditional barbering to the way you wear your hair today. From the shape of a classic cut to the finish of a straight razor, we take time with the details.</p>
        </div>
        <a className="text-link" href="#contact">Visit the shop <ArrowDownRight size={18} aria-hidden="true" /></a>
      </Reveal>
    </div>
  </section>
}

function Hours() {
  return <div className="hours">
    <dl>{business.hours.map(({ days, time }) => <div className="flex items-baseline justify-between gap-4" key={days}><dt>{days}</dt><dd>{time}</dd></div>)}</dl>
    {!business.hoursConfirmed && <p>Hours pending owner confirmation.</p>}
  </div>
}

function Contact() {
  const section = useRef<HTMLElement>(null)
  const [showMap, setShowMap] = useState(false)
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShowMap(true); observer.disconnect() }
    }, {rootMargin: '800px 0px'})
    observer.observe(section.current!)
    return () => observer.disconnect()
  }, [])
  return <section ref={section} id="contact" className="contact page-section" aria-labelledby="contact-heading">
    <div className="wrap grid contact-layout items-center">
      <Reveal>
        <Kicker>Contact</Kicker>
        <h2 id="contact-heading">Visit <em>Legacy.</em></h2>
        <div className="contact-details">
          <address className="detail-row"><MapPin aria-hidden="true" /><span><strong>{business.name}</strong><br />{business.street}<br />{business.city}</span></address>
          <a className="detail-row" href={telephone}><Phone aria-hidden="true" />{business.phone}</a>
          <div className="detail-row"><Clock3 aria-label="Listed shop hours" /><Hours /></div>
        </div>
        <a className="action primary" href={directions} target="_blank" rel="noopener noreferrer"><Navigation size={17} aria-hidden="true" /> Get directions</a>
      </Reveal>
      <Reveal delay={.08} className="map-frame relative">
        {showMap && <iframe loading="lazy" title="Interactive Google map of Legacy Barbershop at 426 North Main Street in Conroe, Texas" src={googleMap} referrerPolicy="no-referrer-when-downgrade" allowFullScreen />}
      </Reveal>
    </div>
  </section>
}

function Footer() {
  return <footer className="site-footer">
    <div className="wrap">
      <div className="footer-main grid items-start">
        <Brand />
        <div><h3>Find us</h3><address>{business.street}<br />{business.city}</address><a className="directions" href={directions} target="_blank" rel="noopener noreferrer">Get directions <ArrowUpRight size={16} aria-hidden="true" /></a></div>
        <div><h3>Call to book</h3><a className="footer-phone" href={telephone}>{business.phone}</a></div>
        <div><h3>Shop hours</h3><Hours /></div>
        <a className="circle-button" href="#home" aria-label="Back to top"><ArrowUp size={19} aria-hidden="true" /></a>
      </div>
      <div className="footer-bottom flex justify-between flex-wrap gap-3"><span>© {new Date().getFullYear()} Legacy Barbershop. All rights reserved.</span><span>Conroe, Texas</span></div>
    </div>
  </footer>
}

export default function App() {
  return <MotionConfig reducedMotion="user">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    <a className="skip" href="#about">Skip to content</a>
    <Header />
    <main>
      <Hero />
      <About />
      <Services />
      <Contact />
    </main>
    <Footer />
  </MotionConfig>
}
