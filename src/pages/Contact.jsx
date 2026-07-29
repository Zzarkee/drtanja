import { useState } from 'react'
import { MapPin, Phone, Mail, Clock, Send, CheckCircle2, ArrowRight } from 'lucide-react'
import Reveal from '../components/Reveal'
import { PageHero } from '../components/Shared'
import { clinic } from '../data/site'

export default function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ ime: '', telefon: '', email: '', poruka: '' })

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const handleSubmit = (e) => {
    e.preventDefault()
    // Bez backend-a: sastavljamo mailto poruku i otvaramo email klijent
    const subject = encodeURIComponent(`Upit sa sajta — ${form.ime}`)
    const body = encodeURIComponent(
      `Ime i prezime: ${form.ime}\nTelefon: ${form.telefon}\nEmail: ${form.email}\n\nPoruka:\n${form.poruka}`
    )
    window.location.href = `${clinic.emails[0].href}?subject=${subject}&body=${body}`
    setSent(true)
  }

  const { lat, lng } = clinic.address
  const bbox = `${lng - 0.006}%2C${lat - 0.004}%2C${lng + 0.006}%2C${lat + 0.004}`
  const mapSrc = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat}%2C${lng}`

  return (
    <>
      <PageHero
        eyebrow="Kontakt i zakazivanje"
        title="Zakažite pregled za vaše dete."
        lead="Najbrži način da dogovorite termin je telefonski poziv. Za opšta pitanja tu je i formular ispod."
      />

      <section className="section" style={{ paddingTop: 'clamp(20px, 3vw, 36px)' }}>
        <div className="container booking-grid">
          {/* Poziv — primarni način zakazivanja */}
          <Reveal className="booking-call">
            <span className="booking-call__eyebrow">Najbrži način</span>
            <h2>Pozovite ordinaciju</h2>
            <p>Dogovorite termin direktno sa nama — bez čekanja i formulara.</p>

            <div className="booking-call__phones">
              {clinic.phones.map((p) => (
                <a key={p.href} href={p.href} className="booking-phone">
                  <Phone size={18} />
                  {p.label}
                </a>
              ))}
            </div>

            <div className="booking-call__hours">
              <div className="booking-call__hours-title"><Clock size={16} /> Radno vreme</div>
              <table>
                <tbody>
                  {clinic.hours.map((h, i) => (
                    <tr key={i}>
                      <td>{h.day}</td>
                      <td>{h.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="booking-call__meta">
              <a href={`https://maps.google.com/?q=${encodeURIComponent(clinic.address.street + ', ' + clinic.address.city)}`} target="_blank" rel="noopener">
                <MapPin size={16} /> {clinic.address.street}, {clinic.address.city}
              </a>
              <a href={clinic.emails[0].href}><Mail size={16} /> {clinic.emails[0].label}</a>
            </div>
          </Reveal>

          {/* Formular — sekundarno */}
          <Reveal delay={0.1} className="contact-form-wrap">
            {sent ? (
              <div className="form-success">
                <CheckCircle2 size={46} />
                <h3>Hvala na poruci!</h3>
                <p>
                  Otvorili smo vaš email program sa pripremljenom porukom. Ako se nije otvorio,
                  pišite nam na <a href={clinic.emails[0].href}>{clinic.emails[0].label}</a> ili
                  pozovite <a href={clinic.phones[0].href}>{clinic.phones[0].label}</a>.
                </p>
                <button className="btn btn-ghost" onClick={() => setSent(false)}>Nova poruka</button>
              </div>
            ) : (
              <>
                <h3 className="contact-form-wrap__title">Ili pošaljite poruku</h3>
                <p className="contact-form-wrap__intro">
                  Za opšta pitanja. Za zakazivanje termina ipak je najbrže da pozovete.
                </p>
                <form className="contact-form" onSubmit={handleSubmit}>
                  <div className="form-row">
                    <div className="field">
                      <label htmlFor="ime">Ime i prezime</label>
                      <input id="ime" name="ime" type="text" required value={form.ime} onChange={update} />
                    </div>
                    <div className="field">
                      <label htmlFor="telefon">Telefon</label>
                      <input id="telefon" name="telefon" type="tel" value={form.telefon} onChange={update} />
                    </div>
                  </div>
                  <div className="field">
                    <label htmlFor="email">Email</label>
                    <input id="email" name="email" type="email" required value={form.email} onChange={update} />
                  </div>
                  <div className="field">
                    <label htmlFor="poruka">Poruka</label>
                    <textarea id="poruka" name="poruka" rows="4" required value={form.poruka} onChange={update} />
                  </div>
                  <button type="submit" className="btn btn-accent">
                    <Send size={17} /> Pošaljite poruku
                  </button>
                </form>
              </>
            )}
          </Reveal>
        </div>

        {/* Mapa */}
        <div className="container" style={{ marginTop: '32px' }}>
          <Reveal className="map-frame">
            <iframe title="Lokacija ordinacije Doktorka Tanja" src={mapSrc} loading="lazy" />
          </Reveal>
        </div>
      </section>
    </>
  )
}
