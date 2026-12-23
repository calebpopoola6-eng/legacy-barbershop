import { useLayoutEffect, useRef } from 'react'
import type { ReactNode } from 'react'
import { Phone, Scissors } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import { telephone } from '../site'

export function Brand({ onClick }: { onClick?: () => void }) {
  return <a href="#home" onClick={onClick} className="brand inline-flex items-center" aria-label="Legacy Barbershop home">
    <svg className="pole" viewBox="0 0 33 69" role="presentation" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.38" strokeLinecap="round" strokeLinejoin="round">
      <path d="M6 13C6 7.1 10.8 3 16.5 3S27 7.1 27 13M10 11c.6-2.4 2-4 4.6-5M7 18h19v32H7zM9 52v2h15v-2" />
      <path d="M9.6 18v32m13.8-32v32" strokeWidth=".8" />
      <path fill="currentColor" stroke="none" d="M9 19h11L9 26zm0 12 15-10v7L9 38zm0 12 15-10v7L9 50zm7.5 6 7.5-4.5V49zM6 15.7H27v2.7H6zm0 34H27V52H6zM8 56h17l-3.8 4.1h-9.4zM14 64h5l-1.4 2.6h-2z" />
      <path d="M4 13h25v3H4zm0 39h25v3H4zm7 9.5h11M14 2h5" />
      <path d="M3.3 21v25M29.7 21v25" strokeWidth=".72" />
    </svg>
    <span className="brand-type"><span>LEGACY</span><span>BARBERSHOP</span></span>
  </a>
}

export function Seal() {
  return <div className="seal" aria-hidden="true">
    <svg viewBox="0 0 120 120" fill="none">
      <defs><path id="stampTop" d="M16 61a44 44 0 0 1 88 0" /><path id="stampBottom" d="M11 60a49 49 0 0 0 98 0" /></defs>
      <g stroke="currentColor" strokeWidth=".7"><circle cx="60" cy="60" r="56" /><circle cx="60" cy="60" r="36" /><circle cx="60" cy="60" r="33.5" /></g>
      <g fill="currentColor" textAnchor="middle" letterSpacing="2.6" fontWeight="600" fontSize="9.3">
        <text><textPath href="#stampTop" startOffset="50%">LEGACY</textPath></text>
        <text><textPath href="#stampBottom" startOffset="50%">BARBERSHOP</textPath></text>
        <path d="m14 54 1.5 4.5L20 60l-4.5 1.5L14 66l-1.5-4.5L8 60l4.5-1.5zm92 0 1.5 4.5L112 60l-4.5 1.5L106 66l-1.5-4.5L100 60l4.5-1.5z"/>
      </g>
      <Scissors x={39} y={39} width={42} height={42} strokeWidth={1.1} transform="rotate(-28 60 60)" />
    </svg>
  </div>
}

export function Kicker({ children }: { children: ReactNode }) {
  return <div className="kicker flex items-center"><span className="star flex items-center" aria-hidden="true"><svg viewBox="0 0 20 20" width="15" height="15" fill="currentColor"><path d="M10 0 12.4 7.1 20 7.4l-6 4.5 2.1 7.5-6.1-4.3-6.1 4.3L6 11.9 0 7.4l7.6-.3z"/></svg></span>{children}</div>
}

export function CallButton() {
  return <a className="action primary" href={telephone}><Phone size={17} strokeWidth={1.9} aria-hidden="true" />Call to book</a>
}

export function Reveal({ children, className, delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 44 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '0px 0px -20px' }} transition={{ ease: [.19,.72,.2,1], duration: 1.05, delay }}>{children}</motion.div>
}

export function Dialog({ title, className, close, children }: { title: string; className: string; close: () => void; children: ReactNode }) {
  const el = useRef<HTMLDialogElement>(null)
  useLayoutEffect(() => {
    const dialog = el.current!
    dialog.showModal()
    return () => dialog.close()
  }, [])
  return <dialog ref={el} className={className} aria-label={title} onCancel={e => { e.preventDefault(); close() }} onClick={e => { if (e.target === e.currentTarget) close() }}>
    {children}
  </dialog>
}
