import HomePage from './pages/HomePage.jsx'
import TrackRequest from './pages/TrackRequest.jsx'

// Minimal path-based routing: each page is a real URL (see public/_redirects for hosting).
const ROUTES = {
  '/': HomePage,
  '/track': TrackRequest,
}

export default function App() {
  const path = window.location.pathname.replace(/\/+$/, '') || '/'
  const Page = ROUTES[path] ?? HomePage
  return <Page />
}
