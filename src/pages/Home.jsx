import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, MapPin, Clock, Phone, Check, Quote } from 'lucide-react'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { clinic, services } from '../data/site'

const homeServices = services.slice(0, 5)

export default function Home() {
  return (
    <>
      {/* ================= HERO ================= */}
      <section className="hero">
        <div className="container hero__inner">
          <div className="hero__copy">
            <motion.span
              className="eyebrow"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Pedijatrijska ordinacija · Gornji Milanovac
            </motion.span>
            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Topla briga za vaše dete, od prvih dana do odraslih godina.
            </motion.h1>
            <motion.p
              className="lead"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.16 }}
            >
              Kod „doktorke Tanje“ vaše dete prati isti lekar kroz sve godine odrastanja —
              sa vremenom za svako pitanje i bez žurbe.
            </motion.p>
            <motion.div
              className="hero__actions"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.24 }}
            >
              <Link to="/kontakt" className="btn btn-primary">Zakažite pregled <ArrowRight size={18} /></Link>
              <Link to="/usluge" className="btn btn-ghost">Naše usluge</Link>
            </motion.div>
          </div>

          <motion.div
            className="hero__photo"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <img src="/images/doktorka.jpg" alt="dr Tatjana Milošević u svojoj ordinaciji" />
            <div className="hero__tag">
              <strong>{clinic.doctor.name}</strong>
              <span>{clinic.doctor.title}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================= INFO STRIP (floating card) ================= */}
      <section className="info-strip">
        <div className="container">
          <div className="info-strip__card">
            <a className="info-strip__item" href={`https://maps.google.com/?q=${encodeURIComponent(clinic.address.street + ', ' + clinic.address.city)}`} target="_blank" rel="noopener">
              <span className="info-strip__ic green"><MapPin size={21} /></span>
              <span className="info-strip__text">
                <strong>Adresa</strong>
                {clinic.address.street}, {clinic.address.note}
              </span>
            </a>
            <div className="info-strip__item">
              <span className="info-strip__ic coral"><Clock size={21} /></span>
              <span className="info-strip__text">
                <strong>Radno vreme</strong>
                Pon–Pet · 9–13h i 16–19h
              </span>
            </div>
            <a className="info-strip__item" href={clinic.phones[0].href}>
              <span className="info-strip__ic sky"><Phone size={21} /></span>
              <span className="info-strip__text">
                <strong>Telefon</strong>
                {clinic.phones[0].label}
              </span>
            </a>
          </div>
        </div>
      </section>

      {/* ================= O ORDINACIJI ================= */}
      <section className="section">
        <div className="container split">
          <Reveal className="split__media">
            <img src="/images/ordinacija-1.jpg" alt="Ordinacija dr Tanje" loading="lazy" />
            <div className="split__badge">
              <strong>{clinic.doctor.years}+</strong>
              <span>godina<br />iskustva</span>
            </div>
          </Reveal>
          <div className="split__copy">
            <Reveal><span className="eyebrow">Jedan lekar, sve godine</span></Reveal>
            <Reveal delay={0.06} as="h2">Pedijatrija koja sluša pre nego što savetuje</Reveal>
            <Reveal delay={0.12}>
              <p className="lead">
                Ordinaciju vodi <strong>{clinic.doctor.name}</strong>, specijalista pedijatrije sa
                više od {clinic.doctor.years} godina iskustva. Isti lekar poznaje istoriju, navike i
                porodicu vašeg deteta — pa su i saveti uvek u pravom kontekstu.
              </p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="check-list">
                <li><Check size={18} /> Bez osuđivanja izbora roditelja</li>
                <li><Check size={18} /> Poverljiv razgovor i sa tinejdžerima</li>
                <li><Check size={18} /> Dostupnost i van radnog vremena, po pozivu</li>
              </ul>
            </Reveal>
            <Reveal delay={0.24}>
              <Link to="/o-nama" className="btn btn-ghost">Upoznajte nas <ArrowRight size={18} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= USLUGE ================= */}
      <section className="section section-tint">
        <div className="container split split--reverse">
          <Reveal className="split__media">
            <img src="/images/ordinacija-2.jpg" alt="Sala za preglede u ordinaciji" loading="lazy" />
          </Reveal>
          <div className="split__copy">
            <Reveal><span className="eyebrow">Usluge</span></Reveal>
            <Reveal delay={0.06} as="h2">Nega koja prati svaku fazu odrastanja</Reveal>
            <Reveal delay={0.12}>
              <ul className="service-list">
                {homeServices.map((s, i) => (
                  <li key={s.title}>
                    <span className="service-list__ic"><Icon name={s.icon} size={20} /></span>
                    <span className="service-list__name">{s.title}</span>
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal delay={0.2}>
              <Link to="/usluge" className="btn btn-primary">Sve usluge <ArrowRight size={18} /></Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= CITAT ================= */}
      <section className="section quote-section">
        <div className="container">
          <Reveal className="pull-quote">
            <Quote className="pull-quote__mark" size={38} />
            <blockquote>
              Pravi pedijatar ume da sasluša, ne osuđuje izbore roditelja i nađe vremena za svako
              dete — od prvih dana života do tinejdžerskih godina.
            </blockquote>
            <cite>{clinic.doctor.name}</cite>
          </Reveal>
        </div>
      </section>

      {/* ================= CTA ================= */}
      <section className="section cta-section">
        <div className="container">
          <Reveal className="cta-banner">
            <div className="cta-banner__media">
              <img src="/images/cekaonica.jpg" alt="Čekaonica ordinacije" loading="lazy" />
            </div>
            <div className="cta-banner__body">
              <span className="eyebrow">Zakazivanje</span>
              <h2>Zakažite pregled za vaše dete</h2>
              <p>Najbrži način je telefonski poziv — dogovorite termin bez čekanja i formulara.</p>
              <div className="cta-actions">
                <a href={clinic.phones[0].href} className="btn btn-accent">
                  <Phone size={17} /> {clinic.phones[0].label}
                </a>
                <Link to="/kontakt" className="btn btn-ghost">Pošaljite poruku</Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
