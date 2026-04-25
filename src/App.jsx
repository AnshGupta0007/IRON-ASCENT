import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cursor from './components/Cursor'
import Loader from './components/Loader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Philosophy from './components/Philosophy'
import Programs from './components/Programs'
import Trainers from './components/Trainers'
import HUD from './components/HUD'
import Schedule from './components/Schedule'
import Simulator from './components/Simulator'
import Calculator from './components/Calculator'
import Testimonials from './components/Testimonials'
import Membership from './components/Membership'
import Arena from './components/Arena'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  const [loaded, setLoaded] = useState(false)

  return (
    <>
      <Cursor />
      <AnimatePresence>
        {!loaded && <Loader onDone={() => setLoaded(true)} />}
      </AnimatePresence>
      {loaded && (
        <>
          <Nav />
          <main>
            <Hero />
            <Ticker />
            <Philosophy />
            <Programs />
            <Trainers />
            <HUD />
            <Schedule />
            <Simulator />
            <Calculator />
            <Testimonials />
            <Membership />
            <Arena />
            <FAQ />
            <Contact />
          </main>
          <Footer />
        </>
      )}
    </>
  )
}
