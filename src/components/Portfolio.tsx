import { useState } from 'react'
import type { MouseEvent } from 'react'
import { useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight, Plus, Scissors, X } from 'lucide-react'
import { business, services, telephone } from '../site'
import type { Service } from '../site'
import { CallButton, Dialog, Kicker, Reveal } from './Design'

function ServiceCard({ service, choose }: { service: Service; choose: () => void }) {
  const reduced = useReducedMotion()
  function tilt(event: MouseEvent<HTMLButtonElement>) {
    if (reduced || !window.matchMedia('(hover:hover)').matches) return
    const node = event.currentTarget
    const { left, top, width, height } = node.getBoundingClientRect()
    node.style.setProperty('--glow-x', `${event.clientX-left}px`)
    node.style.setProperty('--glow-y', `${event.clientY-top}px`)
    node.style.setProperty('--x', `${(.5 - (event.clientY - top) / height) * 5}deg`)
    node.style.setProperty('--y', `${((event.clientX - left) / width - .5) * 6}deg`)
  }
  return <div className="card-stage">
    <button className="service-card relative block w-full text-left" onMouseMove={tilt} onMouseLeave={e => e.currentTarget.removeAttribute('style')} onClick={choose} aria-label={`View ${service.title} details`} aria-haspopup="dialog">
      <span className="card-title"><span>{service.title}</span><small>{service.price ?? 'Call for pricing'}</small></span>
      <span className="circle-button"><Plus size={19} strokeWidth={1.4} aria-hidden="true" /></span>
    </button>
  </div>
}

const guide = [
  { label: 'A fresh haircut', question: 'How close on the sides?', options: ['Keep some length', 'Fade down to skin'] },
  { label: 'A touch-up', question: 'What needs a touch-up?', options: ['Blend the temples and neck', 'Sharpen the hairline'] },
  { label: 'A beard or shave', question: 'Keeping the beard?', options: ['Define the beard line', 'Go clean-shaven'] },
]

export function Services() {
  const [chosen, setChosen] = useState<Service | null>(null)
  const [step, setStep] = useState<number | null>(null)
  const branch = step !== null ? guide[step] : null
  const close = () => { setChosen(null); setStep(null) }
  return <section id="services" aria-labelledby="services-heading" className="services page-section">
    <div className="wrap">
      <Reveal className="section-intro flex justify-between items-end gap-6 flex-wrap">
        <div><Kicker>At the shop</Kicker><h2 id="services-heading">Our <em>Services.</em></h2></div>
        <div className="guide-entry">
          <p>For pricing or to book, call <a href={telephone}>{business.phone}</a></p>
          <button className="text-link" aria-haspopup="dialog" onClick={() => setStep(-1)}><Scissors size={17} />Find my service <ArrowRight size={16} /></button>
        </div>
      </Reveal>
      <div className="service-grid grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        {services.map(service => <ServiceCard key={service.title} service={service} choose={() => setChosen(service)} />)}
      </div>
    </div>
    {(chosen || step !== null) && <Dialog title={chosen?.title ?? 'Find my service'} className="service-dialog" close={close}>
      <div className="relative">
        <button className="circle-button dismiss" onClick={close} aria-label="Close service"><X size={19} /></button>
        {chosen ? <><div className="service-info" key={chosen.title}>
          <span className="mini-label">{branch && 'Your match · '}{chosen.price ?? 'Call for pricing'}</span>
          <h3 aria-live="polite">{chosen.title}</h3><p>{chosen.description}</p>
          <div className="flex flex-wrap items-center gap-5"><CallButton /><a href={telephone}>{business.phone}</a></div>
          {branch && <button className="text-link guide-back" onClick={() => { setChosen(null); setStep(-1) }}><ArrowLeft size={15} />Start over</button>}
        </div></> : <div className="service-info guide" key={step}>
          <span className="mini-label">Find my service · {branch ? '02' : '01'} / 02</span>
          <h3 aria-live="polite">{branch?.question ?? 'What brings you in?'}</h3>
          {(branch?.options ?? guide.map(item => item.label)).map((label, i) => {
            const service = services[branch ? Number(step) * 2 + i : i * 2]
            return <button key={label} className="guide-option" onClick={() => branch ? setChosen(service) : setStep(i)}>{label}<ArrowRight size={18} />
            </button>
          })}
          {branch && <button className="text-link guide-back" onClick={() => setStep(-1)}><ArrowLeft size={15} />Back</button>}
        </div>}
      </div>
    </Dialog>}
  </section>
}

