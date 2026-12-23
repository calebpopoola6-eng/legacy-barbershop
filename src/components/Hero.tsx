import { lazy, Suspense } from 'react'
import { ArrowDown } from 'lucide-react'
import { CallButton, Kicker } from './Design'

const Chair = lazy(() => import('./Chair'))

export function Hero() {
  return <section className="hero plain-hero" id="home" aria-label="Legacy Barbershop, Conroe, Texas">
    <div className="hero-pin">
    <Suspense fallback={null}><Chair /></Suspense>
    <div className="hero-body">
      <div className="hero-copy">
        <Kicker>Conroe, Texas</Kicker>
        <h1 className="wordmark">Legacy<small>Barbershop</small></h1>
        <p className="tagline">Where tradition meets style.</p>
        <p>Classic barbering. Quality cuts.<br className="small-break" /> A neighborhood tradition.</p>
        <div className="hero-actions flex items-center">
          <CallButton />
          <a className="action outline-action" href="#services">Explore our services <ArrowDown size={17} strokeWidth={1.6} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
    <div className="hero-second">
      <p className="tagline">Step into the chair</p>
      <h2>Every cut, <em>done right.</em></h2>
      <p>Walk in to a warm, welcoming shop and leave looking sharp. Give us a call to reserve your time.</p>
      <CallButton />
    </div>
    </div>
  </section>
}
