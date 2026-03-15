'use client'

import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'

// Each lookbook item is a unique abstract CSS/SVG art composition
const lookbookItems = [
  // [0] - Wide hero - Diagonal slash composition
  {
    aspect: 'aspect-video',
    gridClass: 'col-span-2 md:col-span-2',
    label: 'Look 01',
    sublabel: 'Série Urban Cipher',
    render: () => (
      <svg viewBox="0 0 900 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lb0g" cx="30%" cy="50%" r="60%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.12)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <linearGradient id="lb0l" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#050505" />
            <stop offset="100%" stopColor="#111111" />
          </linearGradient>
        </defs>
        <rect width="900" height="500" fill="url(#lb0l)" />
        <rect width="900" height="500" fill="url(#lb0g)" />
        {/* Diagonal slashes */}
        {[0,1,2,3,4,5].map(i => (
          <line key={i} x1={-200 + i * 200} y1="0" x2={100 + i * 200} y2="500"
            stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
        ))}
        {/* Large geometric frame */}
        <polygon points="80,60 820,60 850,250 820,440 80,440 50,250"
          fill="none" stroke="rgba(107,237,28,0.1)" strokeWidth="1" />
        <polygon points="120,100 780,100 810,250 780,400 120,400 90,250"
          fill="none" stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
        {/* Central composition */}
        <rect x="300" y="100" width="300" height="300" fill="none" stroke="rgba(107,237,28,0.12)" strokeWidth="1" />
        <rect x="330" y="130" width="240" height="240" fill="rgba(107,237,28,0.03)" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        <line x1="300" y1="100" x2="600" y2="400" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        <line x1="600" y1="100" x2="300" y2="400" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        <circle cx="450" cy="250" r="60" fill="none" stroke="rgba(107,237,28,0.15)" strokeWidth="1" />
        <circle cx="450" cy="250" r="30" fill="rgba(107,237,28,0.05)" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        {/* Text elements */}
        <text x="60" y="460" fill="rgba(107,237,28,0.3)" fontSize="36" fontFamily="monospace" fontWeight="bold">CIPHER</text>
        <text x="60" y="50" fill="rgba(255,255,255,0.1)" fontSize="11" fontFamily="monospace" letterSpacing="4">COLLECTION URBAINE — SAISON UN — 2026</text>
      </svg>
    ),
  },
  // [1] - Tall - Matrix composition
  {
    aspect: 'aspect-[3/4]',
    gridClass: 'col-span-1',
    label: 'Look 02',
    sublabel: 'Protocole Void',
    render: () => (
      <svg viewBox="0 0 400 530" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="530" fill="#0d0d0d" />
        {Array.from({ length: 7 }, (_, c) =>
          Array.from({ length: 9 }, (_, r) => (
            <rect key={`${r}-${c}`} x={c * 57 + 1} y={r * 59 + 1} width="55" height="57"
              fill="none" stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
          ))
        )}
        {/* Highlighted cells */}
        {[[1,1],[2,2],[3,3],[4,4],[3,5],[2,6]].map(([c,r],i) => (
          <rect key={i} x={c * 57 + 1} y={r * 59 + 1} width="55" height="57"
            fill="rgba(107,237,28,0.05)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        ))}
        <text x="30" y="240" fill="rgba(107,237,28,0.5)" fontSize="64" fontFamily="monospace" fontWeight="bold" letterSpacing="-2">VD</text>
        <text x="30" y="310" fill="rgba(107,237,28,0.5)" fontSize="64" fontFamily="monospace" fontWeight="bold" letterSpacing="-2">PR</text>
        <text x="20" y="512" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="monospace" letterSpacing="3">BL-002 / VOID PROTOCOL</text>
        <line x1="20" y1="520" x2="380" y2="520" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
      </svg>
    ),
  },
  // [2] - Tall - Circular orbit
  {
    aspect: 'aspect-[3/4]',
    gridClass: 'col-span-1',
    label: 'Look 03',
    sublabel: 'Veste Signal',
    render: () => (
      <svg viewBox="0 0 400 530" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lb2g" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.14)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="400" height="530" fill="#080808" />
        <rect width="400" height="530" fill="url(#lb2g)" />
        {[140, 110, 80, 50, 20].map((r, i) => (
          <circle key={i} cx="200" cy="240" r={r}
            fill="none" stroke={`rgba(107,237,28,${0.04 + i * 0.04})`} strokeWidth="1" />
        ))}
        {/* Axis lines */}
        <line x1="0" y1="240" x2="400" y2="240" stroke="rgba(107,237,28,0.1)" strokeWidth="1" />
        <line x1="200" y1="60" x2="200" y2="420" stroke="rgba(107,237,28,0.1)" strokeWidth="1" />
        {/* Diagonal */}
        <line x1="60" y1="100" x2="340" y2="380" stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
        <line x1="340" y1="100" x2="60" y2="380" stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
        {/* Center dot */}
        <circle cx="200" cy="240" r="6" fill="#6BED1C" opacity="0.6" />
        <text x="80" y="260" fill="rgba(107,237,28,0.45)" fontSize="44" fontFamily="monospace" fontWeight="bold" letterSpacing="2">SIG</text>
        <text x="20" y="512" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="monospace" letterSpacing="3">BL-004 / SIGNAL VEST</text>
      </svg>
    ),
  },
  // [3] - Tall - Angular fragments
  {
    aspect: 'aspect-[3/4]',
    gridClass: 'col-span-1',
    label: 'Look 04',
    sublabel: 'Cargo Statique',
    render: () => (
      <svg viewBox="0 0 400 530" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <rect width="400" height="530" fill="#111111" />
        {/* Angled panels */}
        <polygon points="0,0 240,0 400,160 400,530 160,530 0,370"
          fill="none" stroke="rgba(107,237,28,0.1)" strokeWidth="1" />
        <polygon points="40,40 220,40 380,180 380,490 180,490 40,350"
          fill="none" stroke="rgba(107,237,28,0.07)" strokeWidth="1" />
        <polygon points="80,120 200,80 320,200 320,420 200,460 80,380"
          fill="rgba(107,237,28,0.03)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        {/* Interior lines */}
        <line x1="80" y1="120" x2="320" y2="420" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        <line x1="200" y1="80" x2="200" y2="460" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        {/* Accent */}
        <rect x="160" y="200" width="80" height="120" fill="rgba(107,237,28,0.05)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        <text x="80" y="310" fill="rgba(107,237,28,0.45)" fontSize="52" fontFamily="monospace" fontWeight="bold">ST</text>
        <text x="20" y="512" fill="rgba(255,255,255,0.2)" fontSize="10" fontFamily="monospace" letterSpacing="3">BL-003 / STATIC CARGO</text>
      </svg>
    ),
  },
  // [4] - Square/landscape - Striped light leak
  {
    aspect: 'aspect-square',
    gridClass: 'col-span-2 md:col-span-1',
    label: 'Look 05',
    sublabel: 'Chiffre Urbain',
    render: () => (
      <svg viewBox="0 0 500 500" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id="lb4l" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#0a0a0a" />
            <stop offset="100%" stopColor="#040404" />
          </linearGradient>
        </defs>
        <rect width="500" height="500" fill="url(#lb4l)" />
        {/* Vertical scan lines */}
        {Array.from({ length: 20 }, (_, i) => (
          <line key={i} x1={i * 26} y1="0" x2={i * 26} y2="500"
            stroke="rgba(107,237,28,0.04)" strokeWidth="1" />
        ))}
        {/* Horizontal scan lines */}
        {Array.from({ length: 15 }, (_, i) => (
          <line key={i} x1="0" y1={i * 33} x2="500" y2={i * 33}
            stroke="rgba(107,237,28,0.025)" strokeWidth="1" />
        ))}
        <rect x="80" y="80" width="340" height="340" fill="none" stroke="rgba(107,237,28,0.15)" strokeWidth="1" />
        <rect x="110" y="110" width="280" height="280" fill="rgba(107,237,28,0.03)" />
        <text x="90" y="300" fill="rgba(107,237,28,0.55)" fontSize="80" fontFamily="monospace" fontWeight="bold">UC</text>
        <text x="90" y="400" fill="rgba(255,255,255,0.15)" fontSize="11" fontFamily="monospace" letterSpacing="4">SEASON ONE / 2026</text>
        <circle cx="420" cy="120" r="4" fill="#6BED1C" opacity="0.5" />
        <circle cx="430" cy="130" r="2" fill="#6BED1C" opacity="0.3" />
      </svg>
    ),
  },
  // [5] - Wide banner
  {
    aspect: 'aspect-[21/9]',
    gridClass: 'hidden md:block col-span-3',
    label: 'Look 06',
    sublabel: 'Vue d\'ensemble',
    render: () => (
      <svg viewBox="0 0 1200 514" className="w-full h-full" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="lb5g1" cx="25%" cy="50%" r="40%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.1)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <radialGradient id="lb5g2" cx="75%" cy="50%" r="40%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.07)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="1200" height="514" fill="#060606" />
        <rect width="1200" height="514" fill="url(#lb5g1)" />
        <rect width="1200" height="514" fill="url(#lb5g2)" />
        {/* Horizontal lines */}
        {[100,200,300,400].map(y => (
          <line key={y} x1="0" y1={y} x2="1200" y2={y} stroke="rgba(107,237,28,0.04)" strokeWidth="1" />
        ))}
        {/* Vertical dividers */}
        {[300,600,900].map(x => (
          <line key={x} x1={x} y1="0" x2={x} y2="514" stroke="rgba(107,237,28,0.06)" strokeWidth="1" />
        ))}
        {/* Large background text */}
        <text x="100" y="380" fill="rgba(107,237,28,0.06)" fontSize="220" fontFamily="monospace" fontWeight="bold" letterSpacing="-10">BL</text>
        {/* Geometric accents */}
        <polygon points="300,100 600,60 900,100 900,414 600,454 300,414"
          fill="none" stroke="rgba(107,237,28,0.08)" strokeWidth="1" />
        <circle cx="600" cy="257" r="80" fill="none" stroke="rgba(107,237,28,0.1)" strokeWidth="1" />
        <circle cx="600" cy="257" r="40" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.15)" strokeWidth="1" />
        {/* Corner text */}
        <text x="40" y="50" fill="rgba(255,255,255,0.15)" fontSize="11" fontFamily="monospace" letterSpacing="5">BLACK//LIME LOOKBOOK — SAISON UN 2026</text>
        <text x="40" y="490" fill="rgba(107,237,28,0.25)" fontSize="11" fontFamily="monospace" letterSpacing="3">CONÇU POUR LA RUE</text>
        <text x="1050" y="490" fill="rgba(255,255,255,0.15)" fontSize="11" fontFamily="monospace">PE26</text>
      </svg>
    ),
  },
]

function LookbookItem({ item, index }: { item: typeof lookbookItems[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-40px' })

  return (
    <motion.div
      ref={ref}
      className={`${item.gridClass} ${item.aspect} relative overflow-hidden group`}
      initial={{ opacity: 0, scale: 0.96 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ delay: index * 0.08, duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
    >
      <div className="absolute inset-0">
        {item.render()}
      </div>

      {/* Hover overlay */}
      <motion.div
        className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-all duration-500 flex flex-col justify-end p-4 md:p-6"
        initial={false}
      >
        <div className="translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400">
          <div className="font-mono text-[10px] text-lime tracking-widest uppercase mb-1">
            {item.sublabel}
          </div>
          <div className="font-bebas text-lg text-white tracking-wide">
            {item.label}
          </div>
        </div>
      </motion.div>

      {/* Border accent on hover */}
      <div className="absolute inset-0 border border-lime/0 group-hover:border-lime/20 transition-all duration-500 pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-lime/0 group-hover:bg-lime/30 transition-all duration-500" />
    </motion.div>
  )
}

export default function Lookbook() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="lookbook" className="py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black">
      {/* Header */}
      <div ref={ref} className="mb-14">
        <motion.div
          className="section-label mb-4"
          initial={{ opacity: 0, x: -20 }}
          animate={inView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label-dot" />
          <span className="section-label-text">Signal / 003</span>
        </motion.div>

        <div className="flex items-end justify-between">
          <div className="overflow-hidden">
            <motion.h2
              className="font-bebas leading-none"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              <span className="text-white">LOOK</span>
              <span className="text-lime">BOOK</span>
            </motion.h2>
          </div>

          <motion.p
            className="hidden md:block font-mono text-xs text-white/30 tracking-widest max-w-[200px] text-right"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.4 }}
          >
            Éditorial Saison Un — 6 looks
          </motion.p>
        </div>
      </div>

      {/* Asymmetric grid */}
      <div className="grid grid-cols-2 md:grid-cols-3 gap-2 md:gap-3">
        {lookbookItems.map((item, i) => (
          <LookbookItem key={i} item={item} index={i} />
        ))}
      </div>
    </section>
  )
}
