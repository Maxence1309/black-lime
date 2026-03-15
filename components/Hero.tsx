'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const tickerItems = [
  'Streetwear Futuriste',
  'Chiffre Urbain',
  'Identité Digitale',
  'Signal Limité',
  'Protocole Void',
  'PE 2026',
  'Conçu pour la Rue',
  'Bruit. Code. Style.',
]

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  })

  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.6], [1, 0])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.12])

  return (
    <section
      ref={containerRef}
      className="relative h-screen min-h-[700px] overflow-hidden bg-black flex items-center justify-center"
    >
      {/* Layer 1 — deep grid */}
      <motion.div
        className="absolute inset-0 grid-bg"
        style={{ scale: bgScale, opacity: 0.4 }}
      />

      {/* Layer 2 — scanlines */}
      <div className="absolute inset-0 scanlines opacity-15 pointer-events-none" />

      {/* Layer 3 — multi-point radial glow */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: `
            radial-gradient(ellipse 65% 55% at 50% 50%, rgba(107,237,28,0.055) 0%, transparent 70%),
            radial-gradient(ellipse 40% 40% at 15% 85%, rgba(107,237,28,0.022) 0%, transparent 60%),
            radial-gradient(ellipse 35% 30% at 85% 15%, rgba(107,237,28,0.018) 0%, transparent 60%)
          `,
        }}
      />

      {/* Layer 4 — animated horizontal scan beam */}
      <motion.div
        className="absolute left-0 right-0 h-px z-[3] pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent 0%, rgba(107,237,28,0.6) 50%, transparent 100%)',
        }}
        initial={{ y: 0 }}
        animate={{ y: ['0vh', '100vh'], opacity: [0, 0.9, 0.5, 0] }}
        transition={{
          duration: 9,
          repeat: Infinity,
          repeatDelay: 4,
          ease: 'linear',
          times: [0, 0.04, 0.92, 1],
        }}
      />

      {/* HUD — top-left bracket + coords */}
      <div className="absolute top-[76px] left-6 md:left-12">
        <div className="relative w-12 h-12">
          <div className="absolute top-0 left-0 w-full h-px bg-lime/55" />
          <div className="absolute top-0 left-0 w-px h-full bg-lime/55" />
          <div className="absolute top-0 left-0 w-2 h-2 bg-lime" />
        </div>
        <motion.p
          className="font-mono text-[9px] text-lime/30 tracking-widest mt-2 hidden md:block"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          48.86°N / 2.35°E
        </motion.p>
      </div>

      {/* HUD — top-right bracket + status */}
      <div className="absolute top-[76px] right-6 md:right-12 flex flex-col items-end">
        <div className="relative w-12 h-12">
          <div className="absolute top-0 right-0 w-full h-px bg-lime/55" />
          <div className="absolute top-0 right-0 w-px h-full bg-lime/55" />
          <div className="absolute top-0 right-0 w-2 h-2 bg-lime" />
        </div>
        <motion.div
          className="flex items-center gap-2 mt-2 hidden md:flex"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          <motion.span
            className="w-1.5 h-1.5 rounded-full bg-lime"
            animate={{ opacity: [1, 0.2, 1] }}
            transition={{ duration: 1.6, repeat: Infinity }}
          />
          <span className="font-mono text-[9px] text-lime/35 tracking-widest">SIG-ACTIVE</span>
        </motion.div>
      </div>

      {/* HUD — bottom corners */}
      <div className="absolute bottom-[76px] left-6 md:left-12 w-10 h-10">
        <div className="absolute bottom-0 left-0 w-full h-px bg-lime/18" />
        <div className="absolute bottom-0 left-0 w-px h-full bg-lime/18" />
      </div>
      <div className="absolute bottom-[76px] right-6 md:right-12 w-10 h-10">
        <div className="absolute bottom-0 right-0 w-full h-px bg-lime/18" />
        <div className="absolute bottom-0 right-0 w-px h-full bg-lime/18" />
      </div>

      {/* HUD — right hash marks */}
      <div className="absolute top-1/2 -translate-y-1/2 right-8 md:right-[4.5rem] hidden md:flex flex-col items-end gap-[5px]">
        {[72, 44, 60, 32, 52, 26].map((w, i) => (
          <motion.div
            key={i}
            className="h-px bg-lime/22"
            style={{ width: w }}
            initial={{ scaleX: 0, originX: 1 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 1.15 + i * 0.06, duration: 0.4 }}
          />
        ))}
        <motion.span
          className="font-mono text-[8px] text-lime/22 tracking-[0.3em] mt-1.5 uppercase"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.8 }}
        >
          BL / PE25
        </motion.span>
      </div>

      {/* HUD — left vertical text */}
      <motion.div
        className="absolute left-6 md:left-12 top-1/2 -translate-y-1/2 hidden md:flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.7 }}
      >
        <div className="w-px h-14 bg-gradient-to-b from-transparent to-lime/25" />
        <span
          className="font-mono text-[8px] text-lime/18 tracking-[0.28em] uppercase"
          style={{ writingMode: 'vertical-rl' }}
        >
          BLACK//LIME 2026
        </span>
        <div className="w-px h-14 bg-gradient-to-t from-transparent to-lime/25" />
      </motion.div>

      {/* ── Main content ── */}
      <motion.div
        className="relative z-10 text-center px-6 w-full max-w-7xl mx-auto pt-16 md:pt-20"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        {/* Eyebrow */}
        <motion.div
          className="flex items-center justify-center gap-4 mb-8"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          <motion.span
            className="w-10 h-px bg-lime/45"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          />
          <span className="font-mono text-lime text-[10px] tracking-[0.45em] uppercase">
            PE — 2026 Collection
          </span>
          <motion.span
            className="w-10 h-px bg-lime/45"
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.35, duration: 0.5 }}
          />
        </motion.div>

        {/* BLACK */}
        <div className="overflow-hidden leading-none">
          <motion.h1
            className="font-bebas leading-[0.88] text-white"
            style={{ fontSize: 'clamp(3.8rem, 14vw, 11rem)', letterSpacing: '0.02em' }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.3, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            BLACK
          </motion.h1>
        </div>

        {/* //LIME */}
        <div className="overflow-hidden leading-none mb-9">
          <motion.h1
            className="font-bebas leading-[0.88] text-lime glitch-container"
            data-text="//LIME"
            style={{ fontSize: 'clamp(3.8rem, 14vw, 11rem)', letterSpacing: '0.02em' }}
            initial={{ y: '110%' }}
            animate={{ y: 0 }}
            transition={{ delay: 0.42, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
          >
            //LIME
          </motion.h1>
        </div>

        {/* Slogan */}
        <motion.div
          className="flex items-center justify-center gap-5 mb-12"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.6 }}
        >
          <span className="w-12 h-px bg-white/10" />
          <p className="font-chakra text-sm md:text-base tracking-[0.5em] text-white/42 uppercase">
            Porter le Signal
          </p>
          <span className="w-12 h-px bg-white/10" />
        </motion.div>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.06, duration: 0.6 }}
        >
          <a href="#collections" className="btn-primary">
            <span>Explorer la Collection</span>
          </a>
          <a href="#drop" className="btn-secondary">
            <span>Voir le Drop →</span>
          </a>
        </motion.div>

        {/* HUD data row */}
        <motion.div
          className="hidden md:flex justify-center gap-10 mt-14 pt-8 border-t border-white/[0.05]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.55, duration: 0.7 }}
        >
          {[
            { label: 'Collection', value: 'PE 2026' },
            { label: 'Pièces', value: '04' },
            { label: 'Drop', value: 'BL-01' },
            { label: 'Signal', value: 'ACTIF' },
          ].map((item) => (
            <div key={item.label} className="flex flex-col items-center gap-1.5">
              <div className="font-mono text-[9px] text-lime/28 tracking-[0.4em] uppercase">
                {item.label}
              </div>
              <div className="font-bebas text-lg text-white/45 tracking-widest">{item.value}</div>
            </div>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-20 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.7, duration: 0.6 }}
      >
        <motion.div
          className="w-px bg-gradient-to-b from-lime/50 to-transparent"
          style={{ height: 44 }}
          animate={{ scaleY: [0, 1, 0], originY: 0 }}
          transition={{ duration: 1.7, repeat: Infinity, ease: 'easeInOut' }}
        />
        <span className="font-mono text-[9px] text-white/20 tracking-[0.4em] uppercase">Défiler</span>
      </motion.div>

      {/* Bottom ticker */}
      <div className="absolute bottom-0 left-0 right-0 border-t border-white/[0.05] py-3 overflow-hidden bg-black/25 backdrop-blur-sm">
        <motion.div
          className="flex gap-0 whitespace-nowrap"
          animate={{ x: ['0%', '-50%'] }}
          transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
          style={{ willChange: 'transform' }}
        >
          {[...tickerItems, ...tickerItems].map((item, i) => (
            <span key={i} className="flex items-center">
              <span className="font-mono text-[10px] text-white/18 tracking-[0.28em] uppercase px-6">
                {item}
              </span>
              <span className="text-lime/28 text-[7px]">◆</span>
            </span>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
