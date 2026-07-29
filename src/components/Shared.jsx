import { Link } from 'react-router-dom'
import { Phone } from 'lucide-react'
import Reveal from './Reveal'
import { clinic } from '../data/site'

// Sekundarni hero za unutrašnje stranice
export function PageHero({ eyebrow, title, lead }) {
  return (
    <section className="page-hero">
      <div className="container">
        <Reveal>
          <span className="eyebrow">{eyebrow}</span>
        </Reveal>
        <Reveal delay={0.08} as="h1" className="page-hero__title">
          {title}
        </Reveal>
        <Reveal delay={0.16}>
          <p className="lead">{lead}</p>
        </Reveal>
      </div>
    </section>
  )
}

// Topli CTA panel za unutrašnje stranice
export function CtaBanner({ title, text, cta = 'Pošaljite poruku', to = '/kontakt' }) {
  return (
    <section className="section">
      <div className="container">
        <Reveal className="cta-simple">
          <h2>{title}</h2>
          <p>{text}</p>
          <div className="cta-actions">
            <a href={clinic.phones[0].href} className="btn btn-accent">
              <Phone size={16} /> {clinic.phones[0].label}
            </a>
            <Link to={to} className="btn btn-ghost">{cta}</Link>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
