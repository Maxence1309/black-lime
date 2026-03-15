'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const pillars = [
  {
    id: '01',
    title: 'DESIGN FONCTIONNEL',
    desc: 'Chaque coupe a un sens. Chaque couture porte une intention. On conçoit des systèmes portables, pas de simples vêtements.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <rect x="4" y="4" width="12" height="12" stroke="#6BED1C" strokeWidth="1" />
        <rect x="20" y="4" width="12" height="12" stroke="#6BED1C" strokeWidth="1" />
        <rect x="4" y="20" width="12" height="12" stroke="#6BED1C" strokeWidth="1" />
        <rect x="20" y="20" width="12" height="12" stroke="rgba(107,237,28,0.3)" strokeWidth="1" strokeDasharray="2 2" />
        <line x1="10" y1="10" x2="26" y2="26" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: '02',
    title: 'MOUVEMENT URBAIN',
    desc: 'Pensé pour la vitesse. La rue est un système — on a créé l\'uniforme de ceux qui le traversent à plein régime.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <circle cx="18" cy="18" r="14" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        <circle cx="18" cy="18" r="8" stroke="#6BED1C" strokeWidth="1" />
        <circle cx="18" cy="18" r="3" fill="#6BED1C" opacity="0.6" />
        <line x1="4" y1="18" x2="32" y2="18" stroke="rgba(107,237,28,0.4)" strokeWidth="1" />
        <line x1="18" y1="4" x2="18" y2="32" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
      </svg>
    ),
  },
  {
    id: '03',
    title: 'IDENTITÉ DIGITALE',
    desc: 'Tu es ton signal. Dans un monde de bruit, les pièces BLACK//LIME sont la fréquence qu\'on ne peut pas ignorer.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <polygon points="18,3 33,30 3,30" fill="none" stroke="#6BED1C" strokeWidth="1" />
        <polygon points="18,10 28,28 8,28" fill="none" stroke="rgba(107,237,28,0.3)" strokeWidth="1" />
        <line x1="18" y1="3" x2="18" y2="30" stroke="rgba(107,237,28,0.15)" strokeWidth="1" />
        <circle cx="18" cy="24" r="2.5" fill="#6BED1C" opacity="0.7" />
      </svg>
    ),
  },
  {
    id: '04',
    title: 'SIGNAL LIMITÉ',
    desc: 'La rareté est la signature. Chaque drop est une transmission — finie, intentionnelle, et irréversible.',
    icon: (
      <svg width="36" height="36" viewBox="0 0 36 36" fill="none">
        <line x1="3" y1="18" x2="10" y2="18" stroke="#6BED1C" strokeWidth="1" />
        <polyline points="10,9 20,18 10,27" fill="none" stroke="#6BED1C" strokeWidth="1" />
        <polyline points="18,11 28,18 18,25" fill="none" stroke="rgba(107,237,28,0.4)" strokeWidth="1" />
        <circle cx="28" cy="18" r="3" fill="none" stroke="rgba(107,237,28,0.5)" strokeWidth="1" />
      </svg>
    ),
  },
]

export default function BrandDNA() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black border-t border-white/5">
      {/* Header */}
      <div ref={ref} className="mb-20">
        <motion.div
          className="section-label mb-5"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label-dot" />
          <span className="section-label-text">Signal / 005</span>
        </motion.div>

        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6">
          <div className="overflow-hidden">
            <motion.h2
              className="font-bebas leading-none"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <span className="text-white">ADN </span>
              <span className="text-lime">MARQUE</span>
            </motion.h2>
          </div>

          <motion.p
            className="font-mono text-xs text-white/30 tracking-widest max-w-xs md:text-right"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            Quatre piliers. Un signal. L&apos;essence de ce que BLACK//LIME représente.
          </motion.p>
        </div>
      </div>

      {/* Pillars grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5">
        {pillars.map((pillar, i) => (
          <motion.div
            key={pillar.id}
            className="group relative bg-black p-8 md:p-10 overflow-hidden"
            initial={{ opacity: 0, y: 50 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: i * 0.08 + 0.2, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Glow on hover */}
            <div
              className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
              style={{
                background: 'radial-gradient(ellipse at 50% -20%, rgba(107,237,28,0.07) 0%, transparent 70%)',
              }}
            />

            {/* Top border reveal */}
            <motion.div
              className="absolute top-0 left-0 h-px bg-lime"
              initial={{ width: 0 }}
              whileHover={{ width: '100%' }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
            />

            {/* ID */}
            <div className="font-mono text-[11px] text-lime/35 tracking-[0.3em] mb-6">
              {pillar.id}
            </div>

            {/* Icon */}
            <div className="mb-8 group-hover:scale-110 transition-transform duration-300 origin-left">
              {pillar.icon}
            </div>

            {/* Title */}
            <h3 className="font-bebas text-xl md:text-2xl text-white tracking-wider mb-4 group-hover:text-lime transition-colors duration-400 leading-tight">
              {pillar.title}
            </h3>

            {/* Desc */}
            <p className="font-chakra text-sm text-white/35 leading-relaxed">
              {pillar.desc}
            </p>

            {/* Bottom line */}
            <motion.div
              className="absolute bottom-0 left-0 h-px bg-lime/20"
              initial={{ width: 0 }}
              animate={inView ? { width: '40%' } : {}}
              transition={{ delay: i * 0.08 + 0.6, duration: 0.6 }}
            />
          </motion.div>
        ))}
      </div>
    </section>
  )
}
