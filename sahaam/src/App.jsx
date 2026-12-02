import { useEffect, useState } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight, MessageCircle, Send, Mail, MapPin, Clock, CheckCircle2, FlaskConical, Truck, ShieldCheck, LayoutGrid, Check, Search, PackageSearch, Phone } from 'lucide-react'
import { CONTACT, CATEGORIES, VALUES, AUDIENCES, STEPS } from './data.js'

const wa = (text = '') => `https://wa.me/${CONTACT.whatsapp}${text ? `?text=${encodeURIComponent(text)}` : ''}`

function Photo({ cat, className = '' }) {
  if (cat.image) return <img className={`photo ${className}`} src={cat.image} alt={cat.title} loading="lazy" />
  const Icon = cat.icon
  return (
    <div className={`photo placeholder ${className}`} role="img" aria-label={cat.title}>
      <Icon size={48} strokeWidth={1.2} />
    </div>
  )
}

function Header() {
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
          <a className="btn btn-ghost" href={wa('Hello Sahaam Logistics')} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp</a>
          <a className="btn btn-primary" href="/#quote">Request a quote <ArrowUpRight size={16} /></a>
        </div>
      </div>
    </header>
  )
}

// Hero
function Hero() {
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((x) => (x + 1) % CATEGORIES.length), 4500)
    return () => clearInterval(t)
  }, [])
  const cat = CATEGORIES[i]
  const go = (d) => setI((x) => (x + d + CATEGORIES.length) % CATEGORIES.length)
  return (
    <section className="hero" id="top">
      <div className="wrap hero-in">
        <div>
          <p className="eyebrow">SAHAAM / SCIENTIFIC SUPPLY, MADE PRACTICAL</p>
          <h1>The right <span className="blue">things.</span> When needed.</h1>
          <p className="lead">Sahaam Logistics is a dependable supplier, importer, and distributor of laboratory, pharmaceutical, scientific, industrial, and food-testing supplies in Uganda.</p>
          <div className="row">
            <a className="btn btn-primary btn-lg" href="#quote">Tell us what you need <ArrowUpRight size={16} /></a>
            <a className="btn btn-ghost btn-lg" href="#products">Explore products <ChevronRight size={16} /></a>
          </div>
          <p className="note"><Clock size={14} /> Responsive delivery and practical product sourcing support.</p>
        </div>
        <div className="showcase">
          <Photo cat={cat} className="showcase-photo" />
          <span className="tag">{String(i + 1).padStart(2, '0')} — PRODUCT SHOWCASE</span>
          <div className="showcase-cap">
            <div><h3>{cat.short}</h3><small>CATEGORY / UGANDA</small></div>
            <div className="ctrl">
              <button aria-label="Previous" onClick={() => go(-1)}><ChevronLeft size={16} /></button>
              <span className="dots">{CATEGORIES.map((c, n) => <i key={c.id} className={n === i ? 'on' : ''} />)}</span>
              <button aria-label="Next" onClick={() => go(1)}><ChevronRight size={16} /></button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Strip() {
  return (
    <div className="strip">
      <div className="wrap strip-in">
        <p><b>For teams who cannot afford a sourcing dead end.</b> Tell us the product, specification, or photo.</p>
        <ul>
          <li><ShieldCheck size={14} /> PRACTICAL</li>
          <li><Truck size={14} /> RESPONSIVE</li>
          <li><LayoutGrid size={14} /> UGANDA-FOCUSED</li>
        </ul>
      </div>
    </div>
  )
}

function SectionHead({ eyebrow, title, text, light }) {
  return (
    <div className={`sec-head ${light ? 'light' : ''}`}>
      <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
      <p className="sec-text">{text}</p>
    </div>
  )
}

function About() {
  return (
    <section className="sec" id="about">
      <div className="wrap">
        <SectionHead eyebrow="ABOUT SAHAAM" title="A clearer route from requirement to delivery." text="We make it easier for organizations to source the supplies their work depends on — with less guesswork and more useful communication." />
        <div className="about-grid">
          <blockquote>
            <p>“The best supply company is the one that understands what the product needs to do.”</p>
            <footer>Sahaam Logistics Limited<br />Supplier · Importer · Distributor</footer>
          </blockquote>
          <div>
            <p className="body">Sahaam Logistics Limited supplies, imports, and distributes laboratory, pharmaceutical, scientific, and industrial products. Our work is rooted in a simple idea: sourcing should feel more straightforward for the people responsible for critical work.</p>
            <p className="body">From reagents and microbiology products to consumables, equipment, glassware, PPE, and food-testing supplies, we help you move from a need to a practical next step.</p>
            <div className="values">
              {VALUES.map((v) => (
                <div className="value" key={v.title}><v.icon size={20} /><h4>{v.title}</h4><p>{v.text}</p></div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function Products({ onRequest }) {
  const [filter, setFilter] = useState('all')
  const [feat, setFeat] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setFeat((x) => (x + 1) % CATEGORIES.length), 5000)
    return () => clearInterval(t)
  }, [])
  const list = filter === 'all' ? CATEGORIES : CATEGORIES.filter((c) => c.id === filter)
  const f = CATEGORIES[feat]
  return (
    <section className="sec grey" id="products">
      <div className="wrap">
        <SectionHead eyebrow="WHAT WE SOURCE" title="Critical supplies, without the scavenger hunt." text="Browse our core product areas, then send us the exact item or requirement. We can help with the sourcing path." />
        <div className="chips">
          <button className={`chip ${filter === 'all' ? 'on' : ''}`} onClick={() => setFilter('all')}><LayoutGrid size={14} /> View all</button>
          {CATEGORIES.map((c) => (
            <button key={c.id} className={`chip ${filter === c.id ? 'on' : ''}`} onClick={() => setFilter(c.id)}><c.icon size={14} /> {c.short}</button>
          ))}
        </div>
        <div className="prod-grid">
          {filter === 'all' && (
            <aside className="feature">
              <Photo cat={f} className="feature-photo" />
              <small className="mono gold">PRODUCT DISPLAY · AUTO-CHANGING</small>
              <h3>{f.title}</h3>
              <p>{f.blurb}</p>
              <button className="btn btn-gold" onClick={() => onRequest(f.title)}>Request this product area <Send size={15} /></button>
              <div className="ctrl">
                <button aria-label="Previous" onClick={() => setFeat((x) => (x - 1 + CATEGORIES.length) % CATEGORIES.length)}><ChevronLeft size={16} /></button>
                <span className="dots">{CATEGORIES.map((c, n) => <i key={c.id} className={n === feat ? 'on' : ''} />)}</span>
                <button aria-label="Next" onClick={() => setFeat((x) => (x + 1) % CATEGORIES.length)}><ChevronRight size={16} /></button>
              </div>
            </aside>
          )}
          <div className={`cards ${filter === 'all' ? '' : 'wide'}`}>
            {list.map((c) => (
              <article className="card" key={c.id}>
                <Photo cat={c} className="card-photo" />
                <span className="card-icon"><c.icon size={18} /></span>
                <h3>{c.title}</h3>
                <p className="card-blurb">{c.blurb}</p>
                <ul>{c.items.map((it) => <li key={it}>{it}</li>)}</ul>
                <button className="link" onClick={() => onRequest(c.title)}>Request this category <ArrowUpRight size={12} /></button>
              </article>
            ))}
          </div>
        </div>
        <p className="mono foot-note">{CATEGORIES.length} primary categories shown · ask about a specific item</p>
      </div>
    </section>
  )
}

function Industries() {
  return (
    <section className="sec dark" id="industries">
      <div className="wrap">
        <SectionHead light eyebrow="WHO WE SUPPORT" title="Supply that respects the work behind the request." text="Different organizations need different levels of context, timing, and support. We keep the conversation practical." />
        <div className="aud-grid">
          {AUDIENCES.map((a) => (
            <div className="aud" key={a.title}><a.icon size={20} /><h4>{a.title}</h4><p>{a.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Sourcing({ onRequest }) {
  return (
    <section className="sec" id="sourcing">
      <div className="wrap split">
        <div className="split-l">
          <p className="eyebrow">SPECIALIZED SOURCING</p>
          <h2>Not on the shelf? Start here.</h2>
          <ol>
            {STEPS.map((s) => <li key={s.n}><span className="mono gold">{s.n}</span><div><h4>{s.title}</h4><p>{s.text}</p></div></li>)}
          </ol>
        </div>
        <div className="split-r">
          <div className="inner">
            <p className="eyebrow">FOR UNUSUAL REQUIREMENTS</p>
            <h3>Can’t find what you need? Sahaam can source it.</h3>
            <p>Our product request path is designed for the real world: partial information, urgent requirements, and products that are easier to show than describe.</p>
            <ul>
              {['Product name, manufacturer, or brand', 'Catalogue number and specification', 'Required quantity and delivery date', 'Photo or product screenshot'].map((t) => <li key={t}><ArrowUpRight size={12} /> {t}</li>)}
            </ul>
            <button className="btn btn-primary" onClick={() => onRequest('')}>Start a product request <ArrowUpRight size={16} /></button>
          </div>
        </div>
      </div>
    </section>
  )
}

const EMPTY = { name: '', org: '', email: '', product: '', brand: '', cat: '', qty: '', date: '', spec: '' }

function Quote({ form, setForm }) {
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))
  const message = () =>
    [`Quote request`, `Name: ${form.name}`, `Organization: ${form.org || '-'}`, `Email: ${form.email}`, `Product/category: ${form.product}`,
     `Manufacturer/brand: ${form.brand || '-'}`, `Catalogue no.: ${form.cat || '-'}`, `Quantity: ${form.qty || '-'}`, `Delivery date: ${form.date || '-'}`, `Details: ${form.spec || '-'}`].join('\n')

  // No backend yet: hand the request off via email / WhatsApp. Swap for an API call later.
  const submit = (via) => (e) => {
    e.preventDefault()
    if (via === 'email') {
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent('Quote request: ' + form.product)}&body=${encodeURIComponent(message())}`
    } else {
      window.open(wa(message()), '_blank', 'noreferrer')
    }
    setSent(true)
  }

  return (
    <section className="quote" id="quote">
      <div className="wrap quote-in">
        <div>
          <p className="eyebrow light">REQUEST A QUOTE</p>
          <h2>Let us work from the details you have.</h2>
          <p className="q-lead">Tell us what you are looking for. A product name, specification, photo, or a little context is enough to begin the conversation.</p>
          <p className="mono q-note"><CheckCircle2 size={14} /> NO COMPLICATED PROCUREMENT LANGUAGE REQUIRED</p>
        </div>
        <form className="form" onSubmit={submit('email')}>
          <div className="f2">
            <label>YOUR NAME<input required placeholder="Name" value={form.name} onChange={set('name')} /></label>
            <label>ORGANIZATION<input placeholder="Organization" value={form.org} onChange={set('org')} /></label>
            <label>EMAIL ADDRESS<input required type="email" placeholder="you@organization.org" value={form.email} onChange={set('email')} /></label>
            <label>PRODUCT OR CATEGORY<input required placeholder="What do you need?" value={form.product} onChange={set('product')} /></label>
            <label>MANUFACTURER OR BRAND <em>(OPTIONAL)</em><input placeholder="If known" value={form.brand} onChange={set('brand')} /></label>
            <label>CATALOGUE NUMBER <em>(OPTIONAL)</em><input placeholder="If known" value={form.cat} onChange={set('cat')} /></label>
            <label>REQUIRED QUANTITY <em>(OPTIONAL)</em><input placeholder="e.g. 10 boxes" value={form.qty} onChange={set('qty')} /></label>
            <label>REQUIRED DELIVERY DATE <em>(OPTIONAL)</em><input type="date" value={form.date} onChange={set('date')} /></label>
          </div>
          <label>SPECIFICATION OR CONTEXT<textarea rows="4" placeholder="Include pack size, grade, model, quantity, timing, or anything else useful." value={form.spec} onChange={set('spec')} /></label>
          <p className="dashed">Need to share a product photo or document? Email it to {CONTACT.email} after submitting.</p>
          <div className="form-foot">
            <p>{sent ? <><Check size={13} /> Thanks — your message is ready to send in your email or WhatsApp app.</> : 'Send by email, or by WhatsApp for the fastest reply.'}</p>
            <div className="row">
              <button type="button" className="btn btn-ghost" onClick={(e) => { if (e.currentTarget.form.reportValidity()) submit('wa')(e) }}><MessageCircle size={15} /> WhatsApp</button>
              <button type="submit" className="btn btn-primary">Send request <Send size={15} /></button>
            </div>
          </div>
        </form>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <section className="sec" id="contact">
      <div className="wrap">
        <SectionHead eyebrow="CONTACT SAHAAM" title="Have a requirement? Open the conversation." text="For quote requests, use the form above. For a quick first message, WhatsApp is the easiest path." />
        <div className="contact-grid">
          <div><MessageCircle size={20} /><h4>Call or WhatsApp</h4>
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

function Footer() {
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

// No backend yet. When one exists, replace this with a fetch to e.g. GET /api/requests/:code
// returning { code, status, updates: [...] } (or null if not found).
async function lookupRequest(/* code */) {
  return null
}

function Track() {
  const [code, setCode] = useState('')
  const [state, setState] = useState({ status: 'idle' }) // idle | loading | notfound | found
  const submit = async (e) => {
    e.preventDefault()
    const c = code.trim().toUpperCase()
    if (!c) return
    setState({ status: 'loading' })
    const result = await lookupRequest(c)
    setState(result ? { status: 'found', result } : { status: 'notfound', code: c })
  }
  return (
    <>
      <section className="track-hero">
        <div className="wrap">
          <p className="eyebrow">SAHAAM REQUEST TRACKING</p>
          <h1>Know where your request stands.</h1>
          <p className="lead">Enter the tracking code from your confirmation to see the latest status and progress updates.</p>
          <form className="track-form" onSubmit={submit}>
            <Search size={18} />
            <input value={code} onChange={(e) => setCode(e.target.value)} placeholder="e.g. SAH-20261015-ABC12" aria-label="Tracking code" />
            <button className="btn btn-primary" type="submit" disabled={state.status === 'loading'}>Track request <ChevronRight size={16} /></button>
          </form>
        </div>
      </section>
      <section className="track-body">
        <div className="wrap">
          {state.status === 'notfound' ? (
            <>
              <PackageSearch size={28} />
              <h2>We couldn’t find “{state.code}”.</h2>
              <p>Check the code and try again. Online tracking is still being set up, so for a quick update please contact us with your code.</p>
            </>
          ) : (
            <>
              <PackageSearch size={28} />
              <h2>Your request updates, in one place.</h2>
              <p>Tracking codes are provided after you submit a request. If you don’t have yours, contact us and we’ll help.</p>
            </>
          )}
          <p className="help">
            <span>Need a hand?</span>
            <a href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={14} /> WhatsApp {CONTACT.whatsappDisplay}</a>
            {CONTACT.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}><Phone size={14} /> Call {p}</a>)}
            <a href={`mailto:${CONTACT.email}`}>Email Sahaam</a>
          </p>
        </div>
      </section>
      <Contact />
    </>
  )
}

export default function App() {
  const [form, setForm] = useState(EMPTY)
  const requestProduct = (product) => {
    setForm((f) => ({ ...f, product }))
    document.getElementById('quote')?.scrollIntoView({ behavior: 'smooth' })
  }
  if (window.location.pathname.replace(/\/$/, '') === '/track') {
    return (
      <>
        <Header />
        <main><Track /></main>
        <Footer />
      </>
    )
  }
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Strip />
        <About />
        <Products onRequest={requestProduct} />
        <Industries />
        <Sourcing onRequest={requestProduct} />
        <Quote form={form} setForm={setForm} />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
