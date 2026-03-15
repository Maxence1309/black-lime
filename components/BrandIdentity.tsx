'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const tags = ['#URBAIN', '#CHIFFRE', '#FUTURISME', '#VIDE', '#SIGNAL', '#MOUVEMENT', '#TECH', '#RUE']

function Keyword({ children }: { children: React.ReactNode }) {
  return (
    <span className="relative inline-block">
      <span className="text-white font-semibold">{children}</span>
      <span className="absolute -bottom-0.5 left-0 w-full h-px bg-lime/40" />
    </span>
  )
}

function LimeWord({ children }: { children: React.ReactNode }) {
  return <span className="text-lime font-medium">{children}</span>
}

function ManifestoBlock({
  num,
  children,
  delay,
  inView,
}: {
  num: string
  children: React.ReactNode
  delay: number
  inView: boolean
}) {
  return (
    <motion.div
      className="flex gap-5 group"
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay, duration: 0.65, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="flex-shrink-0 pt-0.5">
        <span className="font-mono text-[10px] text-lime/30 tracking-widest">{num}</span>
      </div>
      <div className="border-l border-white/[0.06] group-hover:border-lime/15 transition-colors duration-500 pl-5">
        {children}
      </div>
    </motion.div>
  )
}

export default function BrandIdentity() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section
      id="identity"
      ref={ref}
      className="relative py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black overflow-hidden"
    >
      {/* Left vertical accent */}
      <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-lime/12 to-transparent" />

      {/* Section label */}
      <motion.div
        className="section-label mb-20"
        initial={{ opacity: 0, x: -20 }}
        animate={inView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.5 }}
      >
        <span className="section-label-dot" />
        <span className="section-label-text">Signal / 001</span>
        <span className="section-label-line" />
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 xl:gap-28">
        {/* ── Left: Brand statement ── */}
        <div>
          {['PAS', 'LA MODE.', 'UN', 'SIGNAL.'].map((line, i) => {
            const isAccent = i === 1
            const isOutline = i === 3
            return (
              <div key={i} className="overflow-hidden">
                <motion.h2
                  className={`font-bebas leading-[0.9] ${
                    isAccent ? 'text-lime' : isOutline ? 'outline-text-lime' : 'text-white'
                  }`}
                  style={{ fontSize: 'clamp(3.5rem, 8vw, 7rem)' }}
                  initial={{ y: '100%' }}
                  animate={inView ? { y: 0 } : {}}
                  transition={{ delay: 0.18 + i * 0.08, duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
                >
                  {line}
                </motion.h2>
              </div>
            )
          })}

          {/* Tags */}
          <motion.div
            className="flex flex-wrap gap-2 mt-10"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.65, duration: 0.6 }}
          >
            {tags.map((tag) => (
              <span
                key={tag}
                className="font-mono text-[10px] text-lime/40 border border-lime/12 px-3 py-1 tracking-widest hover:border-lime/35 hover:text-lime/70 transition-all duration-300"
              >
                {tag}
              </span>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Manifesto ── */}
        <div className="flex flex-col justify-center gap-0">
          {/* Opening statement */}
          <motion.p
            className="font-chakra text-lg md:text-xl text-white/60 leading-relaxed mb-10"
            initial={{ opacity: 0, y: 25 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.65 }}
          >
            BLACK//LIME ne fabrique pas des vêtements.
          </motion.p>

          {/* Manifesto blocks */}
          <div className="flex flex-col gap-8 mb-12">
            <ManifestoBlock num="—" delay={0.4} inView={inView}>
              <p className="font-chakra text-base text-white/50 leading-relaxed">
                Il encode le <Keyword>mouvement</Keyword>, distille{' '}
                <LimeWord>l&apos;identité</LimeWord>, et transmet{' '}
                <Keyword>l&apos;intention</Keyword> à travers des pièces conçues pour la{' '}
                <Keyword>fréquence de la rue</Keyword>.
              </p>
            </ManifestoBlock>

            <ManifestoBlock num="—" delay={0.52} inView={inView}>
              <p className="font-chakra text-sm text-white/32 leading-relaxed">
                Fait pour la <Keyword>ville</Keyword>. Pensé pour le{' '}
                <LimeWord>futur</LimeWord>. Chaque pièce est une fonction — là où l&apos;utilitaire
                rencontre l&apos;esthétique à l&apos;intersection de la mode et de la technologie.
              </p>
            </ManifestoBlock>

            <ManifestoBlock num="—" delay={0.64} inView={inView}>
              <p className="font-mono text-[11px] text-white/22 leading-relaxed tracking-wide">
                URBAN MOTION / DIGITAL IDENTITY / FUNCTIONAL DESIGN / LIMITED SIGNAL
              </p>
            </ManifestoBlock>
          </div>

          {/* Stats */}
          <motion.div
            className="grid grid-cols-3 gap-0 border border-white/[0.06] divide-x divide-white/[0.06]"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.76, duration: 0.6 }}
          >
            {[
              { num: '04', label: 'Collections', sub: 'PE 2026' },
              { num: '∞', label: 'Signal', sub: 'En continu' },
              { num: '01', label: 'Identité', sub: 'Une seule' },
            ].map((stat) => (
              <div
                key={stat.label}
                className="px-5 py-5 group hover:bg-lime/[0.03] transition-colors duration-300"
              >
                <div className="font-bebas text-4xl text-lime leading-none mb-1 group-hover:text-lime transition-colors">
                  {stat.num}
                </div>
                <div className="font-mono text-[10px] text-white/35 tracking-widest uppercase mb-1">
                  {stat.label}
                </div>
                <div className="font-mono text-[9px] text-lime/25 tracking-widest">
                  {stat.sub}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Bottom separator */}
      <motion.div
        className="mt-24 h-px bg-lime/12"
        initial={{ scaleX: 0, originX: 0 }}
        animate={inView ? { scaleX: 1 } : {}}
        transition={{ delay: 0.9, duration: 0.9, ease: [0.76, 0, 0.24, 1] }}
      />
    </section>
  )
}
