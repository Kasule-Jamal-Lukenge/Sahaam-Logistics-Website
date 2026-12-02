import { ArrowUpRight, Mail, MapPin, FlaskConical } from 'lucide-react'
import WhatsAppIcon from './WhatsAppIcon.jsx'
import { CONTACT } from '../data.js'

export const wa = (text = '') => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

export function Header() {
  // Absolute "/#id" links work from both the home page and /track
  const links = [['About', '/#about'], ['Products', '/#products'], ['Industries', '/#industries'], ['Sourcing', '/#sourcing'], ['Contact', '/#contact'], ['Track request', '/track']]
  return (
    <header className="header">
      <div className="wrap header-in">
        <a className="brand" href="/">
          <span className="logo"><FlaskConical size={20} /></span>
          <span><b>SAHAAM</b><small>LOGISTICS LIMITED</small></span>
        </a>
        <nav className="nav">
          {links.map(([l, h]) => <a key={l} href={h} className={h === window.location.pathname && h !== '/' ? 'active' : ''}>{l}</a>)}
        </nav>
        <div className="header-cta">
          <a className="btn btn-ghost" href={wa('Hello Sahaam Logistics')} target="_blank" rel="noreferrer"><WhatsAppIcon size={18} /> WhatsApp</a>
          <a className="btn btn-primary" href="/#quote">Request a quote <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}

export function SectionHead({ eyebrow, title, text, light }) {
  return (
    <div className={`sec-head ${light ? 'light' : ''}`}>
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      <p className="sec-text">{text}</p>
    </div>
  )
}

export function Contact() {
  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="CONTACT SAHAAM" title="Have a requirement? Open the conversation." text="For quote requests, use the form above. For a quick first message, WhatsApp is the easiest path." />
        <div className="contact-grid">
          <div><WhatsAppIcon size={22} /><h4>Call or WhatsApp</h4>
            <a href={wa()} target="_blank" rel="noreferrer">WhatsApp {CONTACT.whatsappDisplay}</a>
            {CONTACT.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}>Call {p}</a>)}
          </div>
          <div><Mail size={20} /><h4>Email</h4><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></div>
          <div><MapPin size={20} /><h4>Location</h4><p>Uganda-based supply, import, and distribution support</p></div>
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="wrap footer-in">
        <span>© {new Date().getFullYear()} Sahaam Logistics Limited</span>
        <nav><a href="/#about">About</a><a href="/#products">Products</a><a href="/#quote">Request a quote</a><a href="/track">Track request</a></nav>
        <span className="mono">SUPPLIER / IMPORTER / DISTRIBUTOR</span>
      </div>
    </footer>
  )
}
