'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

export default function Newsletter() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) setSubmitted(true)
  }

  return (
    <section
      ref={ref}
      className="relative py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5 overflow-hidden"
    >
      {/* Background decoration */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <svg className="absolute bottom-0 left-0 right-0 w-full opacity-40" viewBox="0 0 1440 300" preserveAspectRatio="xMidYMax slice">
          <defs>
            <radialGradient id="nlGlow" cx="50%" cy="100%" r="60%">
              <stop offset="0%" stopColor="rgba(107,237,28,0.08)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="1440" height="300" fill="url(#nlGlow)" />
          {/* Horizontal lines */}
          {[50, 100, 150, 200, 250].map(y => (
            <line key={y} x1="0" y1={y} x2="1440" y2={y} stroke="rgba(107,237,28,0.03)" strokeWidth="1" />
          ))}
        </svg>
        {/* Large background text */}
        <div
          className="absolute -bottom-8 left-1/2 -translate-x-1/2 font-bebas text-white/[0.025] whitespace-nowrap leading-none select-none"
          style={{ fontSize: 'clamp(5rem, 18vw, 15rem)' }}
        >
          REJOINS LE SIGNAL
        </div>
      </div>

      <div className="relative max-w-3xl mx-auto text-center">
        {/* Label */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-10"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="w-10 h-px bg-lime/30" />
          <span className="font-mono text-xs text-lime tracking-[0.3em] uppercase">Signal / 006</span>
          <span className="w-10 h-px bg-lime/30" />
        </motion.div>

        {/* Headline */}
        <div className="overflow-hidden mb-2">
          <motion.h2
            className="font-bebas leading-none text-white"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)' }}
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.15, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          >
            REJOINS LE
          </motion.h2>
        </div>
        <div className="overflow-hidden mb-8">
          <motion.h2
            className="font-bebas leading-none text-lime"
            style={{ fontSize: 'clamp(3.5rem, 12vw, 9rem)' }}
            initial={{ y: '100%' }}
            animate={inView ? { y: 0 } : {}}
            transition={{ delay: 0.25, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          >
            SIGNAL
          </motion.h2>
        </div>

        <motion.p
          className="font-chakra text-sm text-white/35 mb-12 tracking-wide"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.45, duration: 0.5 }}
        >
          Accès anticipé. Drops exclusifs. Zéro bruit.
        </motion.p>

        {/* Form */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.55, duration: 0.5 }}
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <motion.form
                key="form"
                className="flex flex-col sm:flex-row gap-0 max-w-lg mx-auto"
                onSubmit={handleSubmit}
                initial={{ opacity: 1 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <div className={`relative flex-1 transition-all duration-300 ${focused ? 'shadow-[0_0_20px_rgba(107,237,28,0.1)]' : ''}`}>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    onFocus={() => setFocused(true)}
                    onBlur={() => setFocused(false)}
                    placeholder="TON@SIGNAL.COM"
                    required
                    className={`w-full bg-white/[0.04] border border-white/10 focus:border-lime/50 outline-none px-6 py-4 font-mono text-xs text-white placeholder-white/20 tracking-widest transition-all duration-300`}
                  />
                  {focused && (
                    <motion.div
                      className="absolute bottom-0 left-0 h-px bg-lime"
                      initial={{ width: 0 }}
                      animate={{ width: '100%' }}
                      transition={{ duration: 0.3 }}
                    />
                  )}
                </div>
                <button
                  type="submit"
                  className="bg-lime text-black font-chakra text-xs tracking-[0.25em] uppercase px-8 py-4 hover:bg-white transition-colors duration-300 font-semibold whitespace-nowrap"
                >
                  Émettre →
                </button>
              </motion.form>
            ) : (
              <motion.div
                key="success"
                className="flex flex-col items-center gap-4"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.76, 0, 0.24, 1] }}
              >
                <div className="w-12 h-12 border border-lime/50 flex items-center justify-center">
                  <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10L8 14L16 6" stroke="#6BED1C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="font-mono text-sm text-lime tracking-[0.3em] uppercase">
                  Signal Reçu
                </p>
                <p className="font-mono text-xs text-white/30 tracking-widest">
                  En attente de transmission.
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        <motion.p
          className="font-mono text-[11px] text-white/20 mt-8 tracking-widest"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          Pas de spam. Uniquement du signal. Désinscription à tout moment.
        </motion.p>
      </div>
    </section>
  )
}
