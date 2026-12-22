import { Route, Routes, useLocation } from 'react-router'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { RevealObserver } from './components/ScrollReveal'
import { ScrollManager } from './components/ScrollManager'
import { SEO } from './components/SEO'
import About from './pages/About'
import GetInvolved from './pages/GetInvolved'
import Home from './pages/Home'
import NotFound from './pages/NotFound'

export default function App() {
  const { pathname } = useLocation()
  return (
    <>
      <a href="#main" className="fixed left-4 top-0 z-50 -translate-y-full bg-forest px-5 py-3 font-semibold text-ivory focus:translate-y-3">
        Skip to content
      </a>
      <SEO />
      <Header />
      <main id="main" tabIndex={-1} key={pathname}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/get-involved" element={<GetInvolved />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <ScrollManager />
      <RevealObserver />
    </>
  )
}
