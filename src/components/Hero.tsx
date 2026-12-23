import { ArrowDown } from 'lucide-react'
import { CallButton, Kicker } from './Design'

export function Hero() {
  return <section className="hero plain-hero" id="home" aria-label="Legacy Barbershop, Conroe, Texas">
    <div className="hero-body">
      <div className="hero-copy">
        <Kicker>Conroe, Texas</Kicker>
        <h1 aria-label="Where tradition meets style."><span>Where</span> <span>Tradition</span> <span>Meets <em>Style.</em></span></h1>
        <p>Classic barbering. Quality cuts.<br className="small-break" /> A neighborhood tradition.</p>
        <div className="hero-actions flex items-center">
          <CallButton />
          <a className="action outline-action" href="#services">Explore our services <ArrowDown size={17} strokeWidth={1.6} aria-hidden="true" /></a>
        </div>
      </div>
    </div>
  </section>
}
