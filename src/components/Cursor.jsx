import { useEffect } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

export default function Cursor() {
  const mx = useMotionValue(-100)
  const my = useMotionValue(-100)
  const dotX = useSpring(mx, { stiffness: 800, damping: 50 })
  const dotY = useSpring(my, { stiffness: 800, damping: 50 })
  const ringX = useSpring(mx, { stiffness: 160, damping: 22 })
  const ringY = useSpring(my, { stiffness: 160, damping: 22 })

  useEffect(() => {
    const move = e => { mx.set(e.clientX); my.set(e.clientY) }
    window.addEventListener('mousemove', move)
    return () => window.removeEventListener('mousemove', move)
  }, [mx, my])

  useEffect(() => {
    const els = document.querySelectorAll('a, button, [data-cursor]')
    const on = () => {
      document.querySelector('.cursor-dot')?.style.setProperty('transform', 'translate(-50%,-50%) scale(2.5)')
      document.querySelector('.cursor-ring')?.style.setProperty('transform', 'translate(-50%,-50%) scale(1.6)')
      document.querySelector('.cursor-ring')?.style.setProperty('border-color', 'rgba(0,229,255,0.8)')
    }
    const off = () => {
      document.querySelector('.cursor-dot')?.style.setProperty('transform', 'translate(-50%,-50%) scale(1)')
      document.querySelector('.cursor-ring')?.style.setProperty('transform', 'translate(-50%,-50%) scale(1)')
      document.querySelector('.cursor-ring')?.style.setProperty('border-color', 'rgba(0,229,255,0.45)')
    }
    els.forEach(el => { el.addEventListener('mouseenter', on); el.addEventListener('mouseleave', off) })
    return () => els.forEach(el => { el.removeEventListener('mouseenter', on); el.removeEventListener('mouseleave', off) })
  })

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{ x: dotX, y: dotY, translateX: '-50%', translateY: '-50%', transition: 'transform 0.3s' }}
      />
      <motion.div
        className="cursor-ring"
        style={{ x: ringX, y: ringY, translateX: '-50%', translateY: '-50%', transition: 'transform 0.3s, border-color 0.3s' }}
      />
    </>
  )
}
