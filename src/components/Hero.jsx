import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

function ParticleCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas.getContext('2d')
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight }
    resize()
    window.addEventListener('resize', resize)

    class Pt {
      reset(init = false) {
        this.x = Math.random() * canvas.width
        this.y = init ? Math.random() * canvas.height : canvas.height + 10
        this.vx = (Math.random() - 0.5) * 0.4
        this.vy = -(Math.random() * 1.1 + 0.2)
        this.life = 1; this.decay = Math.random() * 0.0035 + 0.0008
        this.r = Math.random() * 1.6 + 0.3
        this.c = Math.random() > 0.62 ? '#8B5CF6' : '#00E5FF'
      }
      constructor() { this.reset(true) }
      tick() {
        this.x += this.vx; this.y += this.vy; this.life -= this.decay
        if (this.life <= 0 || this.y < -5) this.reset()
      }
      draw() {
        ctx.save(); ctx.globalAlpha = this.life * 0.55
        ctx.fillStyle = this.c; ctx.shadowBlur = 10; ctx.shadowColor = this.c
        ctx.beginPath(); ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2); ctx.fill()
        ctx.restore()
      }
    }

    const pts = Array.from({ length: 100 }, () => new Pt())
    let mPts = []
    const onMove = e => {
      if (Math.random() > 0.65) {
        mPts.push({ x: e.clientX, y: e.clientY, vx: (Math.random()-0.5)*2.8, vy: (Math.random()-0.5)*2.8, life: 1, r: Math.random()*2+0.5 })
        if (mPts.length > 30) mPts.shift()
      }
    }
    window.addEventListener('mousemove', onMove)

    let id
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      pts.forEach(p => { p.tick(); p.draw() })
      mPts = mPts.filter(p => p.life > 0)
      mPts.forEach(p => {
        p.x += p.vx; p.y += p.vy; p.vx *= 0.92; p.vy *= 0.92; p.life -= 0.04
        ctx.save(); ctx.globalAlpha = p.life * 0.8
        ctx.fillStyle = '#00E5FF'; ctx.shadowBlur = 14; ctx.shadowColor = '#00E5FF'
        ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2); ctx.fill(); ctx.restore()
      })
      id = requestAnimationFrame(draw)
    }
    draw()

    return () => { window.removeEventListener('resize', resize); window.removeEventListener('mousemove', onMove); cancelAnimationFrame(id) }
  }, [])

  return <canvas ref={ref} className="hero-canvas" />
}

const word = (text, delay = 0) => (
  <motion.span
    style={{ display: 'block', overflow: 'hidden' }}
    initial="hidden"
    animate="visible"
  >
    <motion.span
      style={{ display: 'block' }}
      variants={{ hidden: { y: '105%' }, visible: { y: 0, transition: { duration: 1, delay, ease: [0.16, 1, 0.3, 1] } } }}
    >
      {text}
    </motion.span>
  </motion.span>
)

export default function Hero() {
  const [bgLoaded, setBgLoaded] = useState(false)
  const bgRef = useRef(null)

  useEffect(() => {
    const img = new Image()
    img.onload = () => setBgLoaded(true)
    img.src = 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2560&q=90'
  }, [])

  // Parallax on mouse move
  const heroRef = useRef(null)
  const contentRef = useRef(null)
  useEffect(() => {
    const onMove = e => {
      if (!heroRef.current) return
      const cx = e.clientX / window.innerWidth - 0.5
      const cy = e.clientY / window.innerHeight - 0.5
      if (contentRef.current) contentRef.current.style.transform = `translate(${cx * 12}px, ${cy * 8}px)`
      if (bgRef.current) bgRef.current.style.transform = `scale(1.05) translate(${cx * -18}px, ${cy * -10}px)`
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  const stats = [
    { num: '12K+', lbl: 'Athletes Transformed' },
    { num: '94%', lbl: 'Goal Achievement' },
    { num: '8', lbl: 'Elite Facilities' },
    { num: '200+', lbl: 'Classes Per Week' },
  ]

  return (
    <section className="hero" ref={heroRef} id="hero">
      <div
        ref={bgRef}
        className={`hero-bg ${bgLoaded ? 'loaded' : ''}`}
        style={{ backgroundImage: bgLoaded ? `url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=2560&q=90')` : 'none' }}
      />
      <div className="hero-overlay" />
      <div className="hero-grid" />
      <ParticleCanvas />
      <div className="hero-scan" />
      <div className="hero-rings">
        <div className="hero-ring" />
        <div className="hero-ring" />
        <div className="hero-ring" />
      </div>

      <div className="hero-layout">
        <div className="hero-content" ref={contentRef}>
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Premium Performance Movement
          </motion.div>

          <h1 className="hero-title">
            {word('FORGE', 0.5)}
            <span className="line">
              <motion.span
                className="line-inner blue"
                style={{ display: 'block' }}
                variants={{ hidden: { y: '105%' }, visible: { y: 0, transition: { duration: 1, delay: 0.65, ease: [0.16, 1, 0.3, 1] } } }}
                initial="hidden"
                animate="visible"
              >
                YOUR NEXT
              </motion.span>
            </span>
            <span className="line">
              <motion.span
                className="line-inner outline"
                style={{ display: 'block' }}
                variants={{ hidden: { y: '105%' }, visible: { y: 0, transition: { duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] } } }}
                initial="hidden"
                animate="visible"
              >
                FORM.
              </motion.span>
            </span>
          </h1>

          <motion.p
            className="hero-sub"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            This is not a gym. This is an irreversible transformation. IRON ASCENT exists for those who refuse ordinary.
          </motion.p>

          <motion.div
            className="hero-cta"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 1.3 }}
          >
            <a href="#membership" className="btn-primary" onClick={e => { e.preventDefault(); document.querySelector('#membership')?.scrollIntoView({ behavior: 'smooth' }) }}>
              Begin Ascent
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M3 9h12M9 3l6 6-6 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <a href="#protocol" className="btn-ghost" onClick={e => { e.preventDefault(); document.querySelector('#protocol')?.scrollIntoView({ behavior: 'smooth' }) }}>
              View Protocol
            </a>
          </motion.div>
        </div>
      </div>

      <div className="hero-bottom">
        <motion.div
          className="hero-stats"
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.6 }}
        >
          {stats.map((s, i) => (
            <div key={i}>
              <div className="hero-stat-num">{s.num}</div>
              <div className="hero-stat-lbl">{s.lbl}</div>
            </div>
          ))}
        </motion.div>

        <motion.div
          className="hero-scroll-ind"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
        >
          <div className="scroll-line" />
          <span className="scroll-txt">Scroll</span>
        </motion.div>
      </div>
    </section>
  )
}
