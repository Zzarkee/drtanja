import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail, Facebook, Instagram } from 'lucide-react'
import { clinic, nav } from '../data/site'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="footer-logo">
            <svg viewBox="0 0 32 32" fill="none" width="26" height="26">
              <path d="M6 24 C12 23 15 10 26 7" stroke="var(--coral)" strokeWidth="2.6" strokeLinecap="round" />
              <circle cx="20" cy="12" r="3.2" fill="#fff" />
            </svg>
            {clinic.shortName}
          </div>
          <p>
            {clinic.tagline} „{clinic.name}“, {clinic.address.city.replace(/^\d+\s/, '')}.
            Sistematski pregledi i praćenje razvoja dece od rođenja do adolescencije.
          </p>
          <div className="social-row">
            <a href={clinic.social[0].href} target="_blank" rel="noopener" aria-label="Facebook">
              <Facebook size={17} />
            </a>
            <a href={clinic.social[1].href} target="_blank" rel="noopener" aria-label="Instagram">
              <Instagram size={17} />
            </a>
          </div>
        </div>

        <div className="footer-col">
          <h4>Navigacija</h4>
          <ul>
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="footer-col">
          <h4>Kontakt</h4>
          <ul className="footer-contact">
            <li>
              <MapPin size={16} />
              <span>{clinic.address.street}, {clinic.address.city}</span>
            </li>
            {clinic.phones.map((p) => (
              <li key={p.href}>
                <Phone size={16} />
                <a href={p.href}>{p.label}</a>
              </li>
            ))}
            <li>
              <Mail size={16} />
              <a href={clinic.emails[0].href}>{clinic.emails[0].label}</a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Pedijatrijska ordinacija „{clinic.name}“. Sva prava zadržana.</span>
        <span>Gornji Milanovac, Srbija</span>
      </div>
    </footer>
  )
}
