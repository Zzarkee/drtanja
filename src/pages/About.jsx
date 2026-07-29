import { Quote, CheckCircle2 } from 'lucide-react'
import Reveal from '../components/Reveal'
import Icon from '../components/Icon'
import { PageHero, CtaBanner } from '../components/Shared'
import { clinic, values } from '../data/site'

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="O nama"
        title="Jedna ordinacija, jedan lekar, kontinuitet u nezi."
        lead={`Ordinaciju vodi ${clinic.doctor.name}, ${clinic.doctor.title}. Vaše dete tokom celog odrastanja prati isti lekar koji poznaje njegovu istoriju, navike i porodicu.`}
      />

      {/* Doktor bio */}
      <section className="section">
        <div className="container doctor doctor--reverse">
          <Reveal className="doctor__media">
            <img src="/images/intervencije.jpg" alt="dr Tatjana Milošević u ordinaciji" loading="lazy" />
          </Reveal>
          <div className="doctor__copy">
            <Reveal><div className="eyebrow">Lekar</div></Reveal>
            <Reveal delay={0.06} as="h2">{clinic.doctor.name}</Reveal>
            <Reveal delay={0.12}>
              <p className="lead">{clinic.doctor.bio}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <ul className="check-list">
                <li><CheckCircle2 size={19} /> Preko {clinic.doctor.years} godina rada u Opštoj bolnici Gornji Milanovac</li>
                <li><CheckCircle2 size={19} /> Usavršavanje na Institutu za zdravstvenu zaštitu majke i deteta, Beograd</li>
                <li><CheckCircle2 size={19} /> Pristup od novorođenačkog uzrasta do adolescencije</li>
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Filozofija — values */}
      <section className="section section-tint">
        <div className="container">
          <div className="section-head">
            <Reveal><span className="eyebrow">Filozofija rada</span></Reveal>
            <Reveal delay={0.06} as="h2">Koji je pedijatar pravi za vaše dete?</Reveal>
            <Reveal delay={0.12}>
              <p>Ovo pitanje vodi svaki naš pregled i svaki razgovor u ordinaciji.</p>
            </Reveal>
          </div>
          <div className="grid grid-2">
            {values.slice(0, 4).map((v, i) => (
              <Reveal key={v.title} delay={(i % 2) * 0.08}>
                <article className="card">
                  <div className={`card-icon ${['green', 'coral', 'sky', 'green'][i]}`}><Icon name={v.icon} /></div>
                  <h3>{v.title}</h3>
                  <p>{v.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Quote */}
      <section className="section quote-section">
        <div className="container">
          <Reveal className="pull-quote">
            <Quote className="pull-quote__mark" size={40} />
            <blockquote>
              Idealan pedijatar je onaj koji zna da reši hitna stanja, leči uobičajene dečje bolesti
              i pomaže i detetu i roditelju da lakše prebrode izazove odrastanja.
            </blockquote>
            <cite>Iz filozofije rada ordinacije</cite>
          </Reveal>
        </div>
      </section>

      <CtaBanner
        title="Želite da zakažete prvi pregled?"
        text="Rado ćemo odgovoriti na sva pitanja pre prve posete."
      />
    </>
  )
}
