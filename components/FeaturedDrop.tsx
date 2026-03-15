'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

export default function FeaturedDrop() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%'])

  return (
    <section id="drop" ref={ref} className="relative overflow-hidden bg-black">
      {/* Parallax background composition */}
      <motion.div className="absolute inset-0 z-0" style={{ y: bgY }}>
        <svg
          className="w-full h-full"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <radialGradient id="dropCenter" cx="50%" cy="50%" r="55%">
              <stop offset="0%" stopColor="rgba(107,237,28,0.1)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
            <radialGradient id="dropLeft" cx="15%" cy="50%" r="30%">
              <stop offset="0%" stopColor="rgba(107,237,28,0.05)" />
              <stop offset="100%" stopColor="transparent" />
            </radialGradient>
          </defs>
          <rect width="1440" height="900" fill="#030303" />
          <rect width="1440" height="900" fill="url(#dropCenter)" />
          <rect width="1440" height="900" fill="url(#dropLeft)" />

          {/* Fine grid */}
          {Array.from({ length: 25 }, (_, i) => (
            <line key={`v${i}`} x1={i * 60} y1="0" x2={i * 60} y2="900"
              stroke="rgba(107,237,28,0.025)" strokeWidth="1" />
          ))}
          {Array.from({ length: 16 }, (_, i) => (
            <line key={`h${i}`} x1="0" y1={i * 60} x2="1440" y2={i * 60}
              stroke="rgba(107,237,28,0.025)" strokeWidth="1" />
          ))}

          {/* Large outer hexagon */}
          <polygon
            points="720,80 1220,360 1220,640 720,820 220,640 220,360"
            fill="none" stroke="rgba(107,237,28,0.06)" strokeWidth="1"
          />
          <polygon
            points="720,160 1140,390 1140,610 720,740 300,610 300,390"
            fill="none" stroke="rgba(107,237,28,0.04)" strokeWidth="1"
          />

          {/* Massive background text */}
          <text x="200" y="750" fill="rgba(107,237,28,0.04)" fontSize="300"
            fontFamily="monospace" fontWeight="bold" letterSpacing="-20">
            DROP
          </text>

          {/* Accent lines */}
          <line x1="0" y1="180" x2="440" y2="180" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
          <line x1="0" y1="720" x2="440" y2="720" stroke="rgba(107,237,28,0.05)" strokeWidth="1" />
        </svg>
      </motion.div>

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center px-6 md:px-12 lg:px-24 py-32">
        <div className="w-full max-w-5xl">
          {/* Label */}
          <motion.div
            className="flex items-center gap-4 mb-10"
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <motion.span
              className="w-2 h-2 bg-lime rotate-45"
              animate={{ opacity: [1, 0.3, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
            <span className="font-mono text-xs text-lime tracking-[0.3em] uppercase">
              Signal / 004
            </span>
            <span className="font-mono text-[11px] text-lime border border-lime/40 px-2 py-0.5 tracking-widest">
              EN LIGNE
            </span>
          </motion.div>

          {/* Drop number */}
          <div className="overflow-hidden leading-none mb-2">
            <motion.p
              className="font-mono text-xs text-white/30 tracking-[0.5em] uppercase"
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.15, duration: 0.6 }}
            >
              DROP-01 — SÉQUENCE VOID
            </motion.p>
          </div>

          {/* Main title */}
          <div className="overflow-hidden leading-none">
            <motion.h2
              className="font-bebas leading-none text-white"
              style={{ fontSize: 'clamp(4rem, 15vw, 13rem)' }}
              initial={{ y: '105%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.2, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            >
              VOID
            </motion.h2>
          </div>
          <div className="overflow-hidden leading-none mb-10">
            <motion.h2
              className="font-bebas leading-none text-lime"
              style={{ fontSize: 'clamp(4rem, 15vw, 13rem)' }}
              initial={{ y: '105%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
            >
              SEQUENCE
            </motion.h2>
          </div>

          {/* Drop info row */}
          <motion.div
            className="flex flex-wrap gap-8 md:gap-12 mb-10"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.5, duration: 0.6 }}
          >
            {[
              { label: 'Drop ID', value: 'BL-DROP-01' },
              { label: 'Unités', value: '200 pcs' },
              { label: 'Saison', value: 'PE 2026' },
              { label: 'Statut', value: 'Disponible' },
            ].map((info) => (
              <div key={info.label} className="border-l-2 border-lime/30 pl-4">
                <div className="font-mono text-[10px] text-white/35 tracking-[0.3em] uppercase mb-1">
                  {info.label}
                </div>
                <div className="font-chakra text-base text-white font-medium">
                  {info.value}
                </div>
              </div>
            ))}
          </motion.div>

          {/* Description */}
          <motion.p
            className="font-chakra text-base md:text-lg text-white/45 max-w-xl mb-12 leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            Le vide appelle. Noir sur noir, tranché de signaux vert cipher.
            Une veste qui efface la frontière entre le bruit de la ville et
            la transmission système. Seulement 200 unités. Pas de réassort.
          </motion.p>

          {/* CTAs */}
          <motion.div
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.7, duration: 0.5 }}
          >
            <a href="#" className="btn-primary">
              <span>Explorer le Drop</span>
            </a>
            <a href="#" className="btn-secondary">
              <span>Rejoindre la File</span>
            </a>
          </motion.div>
        </div>

        {/* Right - Drop number (desktop) */}
        <motion.div
          className="hidden lg:flex absolute right-12 xl:right-24 top-1/2 -translate-y-1/2 flex-col items-center gap-6"
          initial={{ opacity: 0, x: 40 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          <div
            className="font-bebas text-white/[0.04] leading-none select-none"
            style={{ fontSize: 'clamp(6rem, 12vw, 11rem)', writingMode: 'vertical-rl' }}
          >
            VOID SEQUENCE
          </div>
        </motion.div>
      </div>

      {/* Bottom border */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-white/5" />
    </section>
  )
}
