import { useState, useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { initAnalytics } from '@/hooks/useAnalytics'

import Navbar       from '@/components/layout/Navbar'
import Footer       from '@/components/layout/Footer'
import Hero         from '@/components/sections/Hero'
import Services     from '@/components/sections/Services'
import Gallery      from '@/components/sections/Gallery'
import About        from '@/components/sections/About'
import CtaBanner    from '@/components/sections/CtaBanner'
import Booking      from '@/components/sections/Booking'
import Testimonials from '@/components/sections/Testimonials'
import FAQ          from '@/components/sections/FAQ'
import Contact      from '@/components/sections/Contact'

import Loader        from '@/components/ui/Loader'
import Marquee       from '@/components/ui/Marquee'
import ScrollTop     from '@/components/ui/ScrollTop'
import WhatsAppFloat from '@/components/ui/WhatsAppFloat'
import CookieConsent from '@/components/ui/CookieConsent'

import NotFound from '@/pages/NotFound'

function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Gallery />
        <CtaBanner />
        <About />
        <Booking />
        <Testimonials />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollTop />
      <WhatsAppFloat />
    </>
  )
}

export default function App() {
  const [loaded, setLoaded] = useState(false)
  useEffect(() => {
    if (localStorage.getItem('chaissu_cookies') === 'all') initAnalytics()
    const fn = e => { if (e.key === 'chaissu_cookies' && e.newValue === 'all') initAnalytics() }
    window.addEventListener('storage', fn)
    return () => window.removeEventListener('storage', fn)
  }, [])
  return (
    <BrowserRouter>
      {!loaded && <Loader onDone={() => setLoaded(true)} />}
      {loaded  && <CookieConsent />}
      <div style={{ visibility: loaded ? 'visible' : 'hidden' }}>
        <Routes>
          <Route path="/"  element={<Home />} />
          <Route path="*"  element={<NotFound />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}
