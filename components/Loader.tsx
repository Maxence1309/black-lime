'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface LoaderProps {
  onComplete: () => void
}

export default function Loader({ onComplete }: LoaderProps) {
  const [progress, setProgress] = useState(0)
  const [done, setDone] = useState(false)
  const rafRef = useRef<number | null>(null)
  const startRef = useRef<number | null>(null)
  const DURATION = 2200 // ms

  useEffect(() => {
    const animate = (timestamp: number) => {
      if (!startRef.current) startRef.current = timestamp
      const elapsed = timestamp - startRef.current
      const p = Math.min((elapsed / DURATION) * 100, 100)
      setProgress(Math.floor(p))

      if (p < 100) {
        rafRef.current = requestAnimationFrame(animate)
      } else {
        setTimeout(() => {
          setDone(true)
          setTimeout(onComplete, 600)
        }, 200)
      }
    }

    rafRef.current = requestAnimationFrame(animate)
    return () => { if (rafRef.current) cancelAnimationFrame(rafRef.current) }
  }, [onComplete])

  return (
    <motion.div
      className="fixed inset-0 z-[9999] bg-black flex flex-col items-center justify-center select-none"
      initial={{ opacity: 1 }}
      animate={done ? { opacity: 0 } : { opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
    >
      {/* Scanlines */}
      <div className="absolute inset-0 scanlines opacity-30 pointer-events-none" />

      {/* Background grid */}
      <div className="absolute inset-0 grid-bg opacity-30 pointer-events-none" />

      {/* Corner decorations */}
      <div className="absolute top-8 left-8 w-10 h-10 border-t border-l border-lime/50" />
      <div className="absolute top-8 right-8 w-10 h-10 border-t border-r border-lime/50" />
      <div className="absolute bottom-8 left-8 w-10 h-10 border-b border-l border-lime/50" />
      <div className="absolute bottom-8 right-8 w-10 h-10 border-b border-r border-lime/50" />

      {/* Main logo */}
      <div className="relative mb-16 text-center">
        <motion.div
          className="font-bebas tracking-widest leading-none select-none"
          style={{ fontSize: 'clamp(3rem, 10vw, 7rem)' }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
        >
          <span className="text-white">BLACK</span>
          <span className="text-lime">//</span>
          <span className="text-white">LIME</span>
        </motion.div>

        <motion.div
          className="absolute -bottom-3 left-0 right-0 h-px bg-lime/40"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
        />
      </div>

      {/* Progress counter */}
      <motion.div
        className="font-mono text-2xl text-lime mb-6 tabular-nums tracking-widest"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {String(progress).padStart(3, '0')}
      </motion.div>

      {/* Progress bar */}
      <motion.div
        className="relative w-64 h-px bg-white/10"
        initial={{ opacity: 0, scaleX: 0 }}
        animate={{ opacity: 1, scaleX: 1 }}
        transition={{ delay: 0.1, duration: 0.5 }}
      >
        <div
          className="absolute inset-y-0 left-0 bg-lime transition-none"
          style={{ width: `${progress}%` }}
        />
        <div
          className="absolute top-1/2 -translate-y-1/2 w-1 h-3 bg-lime -translate-x-1/2"
          style={{ left: `${progress}%` }}
        />
      </motion.div>

      {/* Status text */}
      <motion.div
        className="absolute bottom-12 font-mono text-[10px] text-white/25 tracking-[0.4em] uppercase"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        Initialisation du signal...
      </motion.div>
    </motion.div>
  )
}
