'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

const row1 = 'PORTER LE SIGNAL — URBAN CIPHER — VOID PROTOCOL — STATIC CARGO — SIGNAL VEST — CHIFFRE URBAIN — '
const row2 = 'BLACK//LIME — PE 2026 — CONÇU POUR LA RUE — IDENTITÉ DIGITALE — MOUVEMENT URBAIN — SIGNAL LIMITÉ — '
const row3 = 'BRUIT. CODE. STYLE. — FUTURISME URBAIN — PROTOCOLE VOID — ADN SIGNAL — FRÉQUENCE MAXIMALE — '

function MarqueeRow({
  text,
  direction = 1,
  speed = 28,
  size = 'md',
  variant = 'faint',
  delay = 0,
}: {
  text: string
  direction?: 1 | -1
  speed?: number
  size?: 'sm' | 'md' | 'lg'
  variant?: 'faint' | 'outline' | 'accent'
  delay?: number
}) {
  const sizeClass = {
    sm: 'text-base md:text-lg',
    md: 'text-3xl md:text-5xl lg:text-6xl',
    lg: 'text-5xl md:text-7xl lg:text-[6rem]',
  }[size]

  const colorClass = {
    faint: 'text-white/[0.06]',
    accent: 'text-white/[0.1]',
    outline: 'outline-text-lime-faint',
  }[variant]

  const doubled = text.repeat(4)

  return (
    <div className="overflow-hidden py-1" style={{ animationDelay: `${delay}s` }}>
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%'] }}
        transition={{ duration: speed, repeat: Infinity, ease: 'linear' }}
        style={{ willChange: 'transform' }}
      >
        <span className={`font-bebas tracking-widest ${sizeClass} ${colorClass}`}>
          {doubled}
        </span>
        <span className={`font-bebas tracking-widest ${sizeClass} ${colorClass}`}>
          {doubled}
        </span>
      </motion.div>
    </div>
  )
}

export default function MarqueeSignal() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])

  return (
    <motion.section
      ref={ref}
      className="relative py-12 md:py-16 bg-black overflow-hidden border-t border-b border-white/[0.04]"
      style={{ opacity }}
    >
      {/* Glow accent */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse 70% 100% at 50% 50%, rgba(107,237,28,0.04) 0%, transparent 70%)',
        }}
      />

      {/* Scan beam */}
      <motion.div
        className="absolute left-0 right-0 h-px z-10 pointer-events-none"
        style={{
          background:
            'linear-gradient(90deg, transparent, rgba(107,237,28,0.4) 50%, transparent)',
        }}
        animate={{ y: ['0%', '800%'], opacity: [0, 0.8, 0.5, 0] }}
        transition={{ duration: 6, repeat: Infinity, repeatDelay: 2, ease: 'linear' }}
      />

      {/* Row 1 — large, very faint, moving right */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ duration: 0.8 }}
      >
        <MarqueeRow text={row1} direction={1} speed={40} size="lg" variant="faint" />
      </motion.div>

      {/* Row 2 — featured, outline lime, moving left */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.12, duration: 0.8 }}
        className="py-1"
      >
        <div className="overflow-hidden py-1">
          <motion.div
            className="flex whitespace-nowrap"
            animate={{ x: ['-50%', '0%'] }}
            transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
            style={{ willChange: 'transform' }}
          >
            {[row2, row2, row2, row2].map((t, i) => (
              <span
                key={i}
                className="font-bebas tracking-widest text-4xl md:text-6xl lg:text-7xl"
                style={{
                  WebkitTextStroke: '1px rgba(107,237,28,0.22)',
                  color: 'transparent',
                }}
              >
                {t}
              </span>
            ))}
          </motion.div>
        </div>
      </motion.div>

      {/* Row 3 — small, slight tint, moving right slowly */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.24, duration: 0.8 }}
      >
        <MarqueeRow text={row3} direction={1} speed={52} size="sm" variant="accent" />
      </motion.div>

      {/* Center "SIGNAL" flash — very subtle */}
      <motion.div
        className="absolute inset-0 flex items-center justify-center pointer-events-none select-none"
        initial={{ opacity: 0 }}
        animate={inView ? { opacity: 1 } : {}}
        transition={{ delay: 0.4, duration: 1 }}
      >
        <span
          className="font-bebas text-[clamp(3rem,8vw,6rem)] tracking-widest"
          style={{
            color: 'transparent',
            WebkitTextStroke: '1px rgba(107,237,28,0.08)',
          }}
        >
          — SIGNAL —
        </span>
      </motion.div>
    </motion.section>
  )
}
