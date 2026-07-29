import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { PageHero, CtaBanner } from '../components/Shared'
import { services } from '../data/site'

const flow = [
  { label: 'Pre pregleda', value: 'Zakazivanje telefonom, bez dugog čekanja' },
  { label: 'Tokom pregleda', value: 'Vreme za sva pitanja roditelja' },
  { label: 'Posle pregleda', value: 'Jasne preporuke i dalji koraci' },
  { label: 'Po potrebi', value: 'Kontrola ili konsultacija telefonom' },
]

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="Usluge"
        title="Nega koja prati dete kroz svaku fazu odrastanja."
        lead="Od prvog sistematskog pregleda novorođenčeta do razgovora sa tinejdžerom o samostalnosti — sve u jednoj ordinaciji."
      />

      <section className="section">
        <div className="container">
          <div className="grid grid-3">
            {services.map((s, i) => (
              <Reveal key={s.title} delay={(i % 3) * 0.08}>
                <article className="card service-card">
                  <div className={`card-icon ${s.tone}`}><Icon name={s.icon} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Kako izgleda pregled */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <Reveal><div className="eyebrow">Kako izgleda pregled</div></Reveal>
            <Reveal delay={0.06} as="h2">Bez žurbe, sa objašnjenjem svakog koraka</Reveal>
          </div>
          <div className="flow-strip">
            {flow.map((f, i) => (
              <Reveal key={f.label} delay={i * 0.08} className="flow">
                <span className="flow__label">{f.label}</span>
                <span className="flow__value">{f.value}</span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBanner
        title="Niste sigurni koja usluga vam je potrebna?"
        text="Pozovite ordinaciju — zajedno ćemo utvrditi šta je sledeći korak za vaše dete."
      />
    </>
  )
}
