import { useState } from 'react'
import { ChevronRight, Search, PackageSearch, Phone } from 'lucide-react'
import { CONTACT } from '../data.js'
import { wa, Header, Footer, Contact } from '../components/common.jsx'
import WhatsAppIcon from '../components/WhatsAppIcon.jsx'

// No backend yet. When one exists, replace this with a fetch to e.g. GET /api/requests/:code
// returning { code, status, updates: [...] } (or null if not found).
async function lookupRequest(/* code */) {
  return null
}

function TrackRequestBody() {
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
            <a href={wa()} target="_blank" rel="noreferrer"><WhatsAppIcon size={15} /> WhatsApp {CONTACT.whatsappDisplay}</a>
            {CONTACT.phones.map((p) => <a key={p} href={`tel:${p.replace(/\s/g, '')}`}><Phone size={14} /> Call {p}</a>)}
            <a href={`mailto:${CONTACT.email}`}>Email Sahaam</a>
          </p>
        </div>
      </section>
      <Contact />
    </>
  )
}

export default function TrackRequest() {
  return (
    <>
      <Header />
      <main><TrackRequestBody /></main>
      <Footer />
    </>
  )
}
