import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const MESSAGES = [
  'INITIALIZING SYSTEM',
  'LOADING PROTOCOLS',
  'CALIBRATING HUD',
  'SYNCING BIOMETRICS',
  'PREPARING ASCENT',
  'SYSTEM READY',
]

// SVG Logo mark — mountain peak + A shape
function LogoMark({ size = 40 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 40 40" fill="none">
      <path d="M4 34 L20 4 L36 34" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 26 L30 26" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <circle cx="20" cy="4" r="3" fill="#00E5FF" />
      <circle cx="20" cy="4" r="3" fill="#00E5FF" opacity="0.5" style={{ filter: 'blur(4px)' }} />
    </svg>
  )
}

export { LogoMark }

export default function Loader({ onDone }) {
  const [pct, setPct] = useState(0)
  const [msgIdx, setMsgIdx] = useState(0)

  useEffect(() => {
    let p = 0
    const id = setInterval(() => {
      p += Math.random() * 14 + 3
      if (p >= 100) {
        p = 100
        clearInterval(id)
        setTimeout(onDone, 500)
      }
      setPct(Math.floor(p))
      setMsgIdx(Math.min(Math.floor(p / 20), MESSAGES.length - 1))
    }, 130)
    return () => clearInterval(id)
  }, [onDone])

  return (
    <motion.div
      className="loader"
      exit={{ opacity: 0, scale: 1.04 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="loader-logo-wrap">
        <LogoMark size={44} />
        <div className="loader-wordmark">
          IRON <span>ASCENT</span>
        </div>
      </div>
      <div className="loader-pct">{pct.toString().padStart(3, '0')}%</div>
      <div className="loader-bar-wrap">
        <motion.div
          className="loader-bar"
          animate={{ width: `${pct}%` }}
          transition={{ duration: 0.12, ease: 'linear' }}
        />
      </div>
      <div className="loader-status">{MESSAGES[msgIdx]}</div>
    </motion.div>
  )
}
