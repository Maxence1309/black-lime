'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

export default function Cursor() {
  const [pos, setPos] = useState({ x: -100, y: -100 })
  const [isHovering, setIsHovering] = useState(false)
  const [isClicking, setIsClicking] = useState(false)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Only show custom cursor on pointer-fine devices
    if (window.matchMedia('(pointer: fine)').matches) {
      setIsVisible(true)
    } else {
      return
    }

    const move = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY })
    }

    const down = () => setIsClicking(true)
    const up = () => setIsClicking(false)

    const handleHoverStart = (e: Event) => {
      const target = e.target as Element
      if (target.closest('a, button, [data-hover]')) {
        setIsHovering(true)
      }
    }
    const handleHoverEnd = (e: Event) => {
      const target = e.target as Element
      if (target.closest('a, button, [data-hover]')) {
        setIsHovering(false)
      }
    }

    window.addEventListener('mousemove', move)
    window.addEventListener('mousedown', down)
    window.addEventListener('mouseup', up)
    document.addEventListener('mouseover', handleHoverStart)
    document.addEventListener('mouseout', handleHoverEnd)

    return () => {
      window.removeEventListener('mousemove', move)
      window.removeEventListener('mousedown', down)
      window.removeEventListener('mouseup', up)
      document.removeEventListener('mouseover', handleHoverStart)
      document.removeEventListener('mouseout', handleHoverEnd)
    }
  }, [])

  if (!isVisible) return null

  return (
    <>
      {/* Dot */}
      <motion.div
        className="fixed top-0 left-0 z-[9999] pointer-events-none mix-blend-difference"
        animate={{
          x: pos.x - 4,
          y: pos.y - 4,
          scale: isClicking ? 0.5 : 1,
          opacity: isHovering ? 0 : 1,
        }}
        transition={{ type: 'spring', stiffness: 3000, damping: 100, mass: 0.1 }}
        style={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: '#6BED1C' }}
      />

      {/* Ring */}
      <motion.div
        className="fixed top-0 left-0 z-[9998] pointer-events-none"
        animate={{
          x: pos.x - 20,
          y: pos.y - 20,
          scale: isHovering ? 1.8 : isClicking ? 0.8 : 1,
          opacity: isHovering ? 0.6 : 0.35,
        }}
        transition={{ type: 'spring', stiffness: 600, damping: 40, mass: 0.5 }}
        style={{
          width: 40,
          height: 40,
          borderRadius: '50%',
          border: '1px solid #6BED1C',
        }}
      />
    </>
  )
}
