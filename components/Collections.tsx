'use client'

import { useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

const products = [
  {
    id: '001',
    name: 'URBAN CIPHER',
    category: 'HOODIE',
    price: '€ 180',
    desc: 'Fleece tech oversize. Poches utilitaires cachées. Prêt à émettre.',
    svgPath: (id: string) => (
      <g>
        <defs>
          <radialGradient id={`g${id}`} cx="50%" cy="42%" r="52%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.2)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
          <pattern id={`p${id}`} width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M 28 0 L 0 0 0 28" fill="none" stroke="rgba(107,237,28,0.055)" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="460" fill="#060606" />
        <rect width="400" height="460" fill={`url(#p${id})`} />
        <rect width="400" height="460" fill={`url(#g${id})`} />
        {/* Corner markers */}
        <line x1="20" y1="20" x2="50" y2="20" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        <line x1="20" y1="20" x2="20" y2="50" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        <line x1="380" y1="20" x2="350" y2="20" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        <line x1="380" y1="20" x2="380" y2="50" stroke="rgba(107,237,28,0.25)" strokeWidth="1" />
        <line x1="20" y1="440" x2="50" y2="440" stroke="rgba(107,237,28,0.12)" strokeWidth="1" />
        <line x1="20" y1="440" x2="20" y2="410" stroke="rgba(107,237,28,0.12)" strokeWidth="1" />
        <line x1="380" y1="440" x2="350" y2="440" stroke="rgba(107,237,28,0.12)" strokeWidth="1" />
        <line x1="380" y1="440" x2="380" y2="410" stroke="rgba(107,237,28,0.12)" strokeWidth="1" />
        {/* Hoodie silhouette */}
        <path d="M155,115 L125,158 L96,200 L96,355 L304,355 L304,200 L275,158 L245,115 Z"
          fill="none" stroke="rgba(107,237,28,0.28)" strokeWidth="1.5" />
        <path d="M175,115 C175,95 225,95 225,115 L245,115 C245,85 200,65 200,65 C200,65 155,85 155,115 Z"
          fill="none" stroke="rgba(107,237,28,0.22)" strokeWidth="1.5" />
        <path d="M155,115 L125,158" stroke="rgba(107,237,28,0.18)" strokeWidth="1" />
        <path d="M245,115 L275,158" stroke="rgba(107,237,28,0.18)" strokeWidth="1" />
        <line x1="96" y1="248" x2="304" y2="248" stroke="rgba(107,237,28,0.1)" strokeWidth="1" strokeDasharray="4 4" />
        <polygon points="200,148 238,196 200,244 162,196" fill="none" stroke="rgba(107,237,28,0.15)" strokeWidth="1" />
        <circle cx="200" cy="196" r="18" fill="none" stroke="rgba(107,237,28,0.18)" strokeWidth="1" />
        <circle cx="200" cy="196" r="4" fill="rgba(107,237,28,0.3)" />
        <text x="24" y="450" fill="rgba(107,237,28,0.28)" fontSize="10" fontFamily="monospace" letterSpacing="2">BL-001 / URBAN CIPHER</text>
      </g>
    ),
  },
  {
    id: '002',
    name: 'VOID PROTOCOL',
    category: 'JACKET',
    price: '€ 340',
    desc: 'Coque tactique. Zip asymétrique. Conçu pour un rendement maximal.',
    svgPath: (id: string) => (
      <g>
        <defs>
          <radialGradient id={`g${id}`} cx="62%" cy="36%" r="50%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.16)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="400" height="460" fill="#080808" />
        <rect width="400" height="460" fill={`url(#g${id})`} />
        {[0,1,2,3,4,5,6].map(i => (
          <line key={i} x1={i*66} y1="0" x2={i*66} y2="460" stroke="rgba(107,237,28,0.04)" strokeWidth="1" />
        ))}
        {/* Corner markers */}
        <line x1="20" y1="20" x2="50" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="20" y1="20" x2="20" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="350" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="380" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        {/* Jacket */}
        <path d="M128,96 L98,158 L78,200 L78,375 L322,375 L322,200 L302,158 L272,96 Z"
          fill="none" stroke="rgba(107,237,28,0.24)" strokeWidth="1.5" />
        <path d="M128,96 L148,138 L168,96" fill="none" stroke="rgba(107,237,28,0.18)" strokeWidth="1" />
        <path d="M232,96 L252,138 L272,96" fill="none" stroke="rgba(107,237,28,0.18)" strokeWidth="1" />
        <path d="M200,96 L200,375" stroke="rgba(107,237,28,0.1)" strokeWidth="1" strokeDasharray="5 4" />
        <path d="M78,238 L200,238" stroke="rgba(107,237,28,0.14)" strokeWidth="1" />
        <rect x="138" y="178" width="44" height="30" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <polygon points="200,158 240,208 200,258 160,208" fill="rgba(107,237,28,0.03)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        <text x="24" y="450" fill="rgba(107,237,28,0.24)" fontSize="10" fontFamily="monospace" letterSpacing="2">BL-002 / VOID PROTOCOL</text>
      </g>
    ),
  },
  {
    id: '003',
    name: 'STATIC CARGO',
    category: 'PANTS',
    price: '€ 220',
    desc: 'Cargo multi-poches. Silhouette ajustable. Fait pour le mouvement.',
    svgPath: (id: string) => (
      <g>
        <defs>
          <radialGradient id={`g${id}`} cx="46%" cy="58%" r="50%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.14)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="400" height="460" fill="#050505" />
        <rect width="400" height="460" fill={`url(#g${id})`} />
        {[0,1,2,3,4,5,6,7].map(i => (
          <line key={i} x1={i*56-50} y1="0" x2={i*56+160} y2="460" stroke="rgba(107,237,28,0.03)" strokeWidth="1" />
        ))}
        <line x1="20" y1="20" x2="50" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="20" y1="20" x2="20" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="350" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="380" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        {/* Cargo */}
        <path d="M148,76 L126,76 L106,196 L116,415 L188,415 L200,278 L212,415 L284,415 L294,196 L274,76 Z"
          fill="none" stroke="rgba(107,237,28,0.26)" strokeWidth="1.5" />
        <rect x="112" y="196" width="56" height="46" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <rect x="232" y="196" width="56" height="46" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <rect x="118" y="290" width="46" height="36" fill="none" stroke="rgba(107,237,28,0.14)" strokeWidth="1" strokeDasharray="3 3" />
        <line x1="126" y1="96" x2="274" y2="96" stroke="rgba(107,237,28,0.2)" strokeWidth="2" />
        <line x1="196" y1="76" x2="204" y2="76" stroke="rgba(107,237,28,0.5)" strokeWidth="2" />
        <text x="24" y="450" fill="rgba(107,237,28,0.26)" fontSize="10" fontFamily="monospace" letterSpacing="2">BL-003 / STATIC CARGO</text>
      </g>
    ),
  },
  {
    id: '004',
    name: 'SIGNAL VEST',
    category: 'UTILITY',
    price: '€ 160',
    desc: 'Veste utilitaire légère. Système modulaire. Se superpose à tout.',
    svgPath: (id: string) => (
      <g>
        <defs>
          <radialGradient id={`g${id}`} cx="50%" cy="48%" r="52%">
            <stop offset="0%" stopColor="rgba(107,237,28,0.18)" />
            <stop offset="100%" stopColor="transparent" />
          </radialGradient>
        </defs>
        <rect width="400" height="460" fill="#070707" />
        <rect width="400" height="460" fill={`url(#g${id})`} />
        {[1,2,3].map(r => (
          <circle key={r} cx="200" cy="225" r={r * 82} fill="none" stroke="rgba(107,237,28,0.045)" strokeWidth="1" />
        ))}
        <line x1="20" y1="20" x2="50" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="20" y1="20" x2="20" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="350" y2="20" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        <line x1="380" y1="20" x2="380" y2="50" stroke="rgba(107,237,28,0.22)" strokeWidth="1" />
        {/* Vest */}
        <path d="M158,76 L136,118 L118,158 L118,355 L282,355 L282,158 L264,118 L242,76 Z"
          fill="none" stroke="rgba(107,237,28,0.26)" strokeWidth="1.5" />
        <path d="M158,76 L200,136 L242,76" fill="none" stroke="rgba(107,237,28,0.35)" strokeWidth="1.5" />
        <rect x="122" y="188" width="62" height="52" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        <rect x="216" y="188" width="62" height="52" fill="rgba(107,237,28,0.04)" stroke="rgba(107,237,28,0.2)" strokeWidth="1" />
        <rect x="128" y="275" width="52" height="42" fill="none" stroke="rgba(107,237,28,0.14)" strokeWidth="1" />
        <rect x="220" y="275" width="52" height="42" fill="none" stroke="rgba(107,237,28,0.14)" strokeWidth="1" />
        <line x1="200" y1="136" x2="200" y2="355" stroke="rgba(107,237,28,0.2)" strokeWidth="1" strokeDasharray="5 3" />
        <text x="24" y="450" fill="rgba(107,237,28,0.24)" fontSize="10" fontFamily="monospace" letterSpacing="2">BL-004 / SIGNAL VEST</text>
      </g>
    ),
  },
]

function ProductCard({ product, index }: { product: typeof products[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.article
      ref={ref}
      className="group relative flex flex-col"
      initial={{ opacity: 0, y: 70 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ delay: index * 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Visual area */}
      <div
        className="relative overflow-hidden bg-[#060606] transition-all duration-500"
        style={{
          border: isHovered
            ? '1px solid rgba(107,237,28,0.35)'
            : '1px solid rgba(255,255,255,0.05)',
          boxShadow: isHovered
            ? '0 0 30px rgba(107,237,28,0.08), inset 0 0 30px rgba(107,237,28,0.03)'
            : 'none',
        }}
      >
        <svg
          viewBox="0 0 400 460"
          className="w-full transition-transform duration-700"
          style={{
            aspectRatio: '400/460',
            transform: isHovered ? 'scale(1.04)' : 'scale(1)',
          }}
          preserveAspectRatio="xMidYMid meet"
        >
          {product.svgPath(product.id)}
        </svg>

        {/* Glow overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            background: 'radial-gradient(circle at 50% 40%, rgba(107,237,28,0.07) 0%, transparent 65%)',
            opacity: isHovered ? 1 : 0,
          }}
        />

        {/* Scan beam on hover */}
        <AnimatePresence>
          {isHovered && (
            <motion.div
              className="absolute left-0 right-0 h-px pointer-events-none z-10"
              style={{
                background:
                  'linear-gradient(90deg, transparent, rgba(107,237,28,0.7) 50%, transparent)',
              }}
              initial={{ y: 0, opacity: 0 }}
              animate={{ y: ['0%', '100%'], opacity: [0, 1, 0.6, 0] }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.9, ease: 'easeInOut', times: [0, 0.05, 0.9, 1] }}
            />
          )}
        </AnimatePresence>

        {/* Category label — top right */}
        <div
          className="absolute top-3 right-3 font-mono text-[10px] tracking-widest px-2 py-1 transition-all duration-400"
          style={{
            color: isHovered ? '#6BED1C' : 'rgba(107,237,28,0.35)',
            borderColor: isHovered ? 'rgba(107,237,28,0.4)' : 'rgba(107,237,28,0.12)',
            border: '1px solid',
          }}
        >
          {product.category}
        </div>

        {/* Status — top left, visible on hover */}
        <motion.div
          className="absolute top-3 left-3 font-mono text-[9px] tracking-widest flex items-center gap-1.5"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-lime" />
          <span className="text-lime/70 uppercase">Disponible</span>
        </motion.div>

        {/* Center CTA */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0 }}
          transition={{ duration: 0.25, delay: isHovered ? 0.1 : 0 }}
        >
          <div
            className="px-5 py-3 backdrop-blur-sm"
            style={{
              background: 'rgba(0,0,0,0.75)',
              border: '1px solid rgba(107,237,28,0.35)',
            }}
          >
            <span className="font-mono text-[11px] text-lime tracking-[0.3em] uppercase">
              Voir la Pièce →
            </span>
          </div>
        </motion.div>
      </div>

      {/* Info area */}
      <div
        className="p-5 flex-1 flex flex-col transition-all duration-500"
        style={{
          border: isHovered
            ? '1px solid rgba(107,237,28,0.25)'
            : '1px solid rgba(255,255,255,0.05)',
          borderTop: 'none',
          background: isHovered ? 'rgba(107,237,28,0.015)' : 'transparent',
        }}
      >
        <div className="flex items-start justify-between mb-2">
          <span className="font-mono text-[9px] text-lime/35 tracking-widest uppercase">
            BL-{product.id}
          </span>
          <span
            className="font-mono text-[9px] tracking-widest transition-colors duration-300"
            style={{ color: isHovered ? 'rgba(107,237,28,0.6)' : 'rgba(255,255,255,0.25)' }}
          >
            {product.price}
          </span>
        </div>

        <h3
          className="font-bebas text-[1.35rem] tracking-wider leading-none mb-2.5 transition-colors duration-300"
          style={{ color: isHovered ? 'rgba(107,237,28,0.9)' : '#ffffff' }}
        >
          {product.name}
        </h3>

        <div
          className="w-8 h-px mb-3 transition-all duration-400"
          style={{ background: isHovered ? '#6BED1C' : 'rgba(255,255,255,0.1)' }}
        />

        <p className="font-chakra text-xs text-white/32 leading-relaxed flex-1 mb-4">
          {product.desc}
        </p>

        <motion.button
          className="self-start font-mono text-[10px] tracking-widest uppercase transition-all duration-300"
          style={{
            color: isHovered ? '#6BED1C' : 'rgba(107,237,28,0.4)',
            borderBottom: isHovered ? '1px solid rgba(107,237,28,0.5)' : '1px solid rgba(107,237,28,0.15)',
            paddingBottom: '2px',
          }}
          whileHover={{ x: 3 }}
        >
          Ajouter →
        </motion.button>
      </div>
    </motion.article>
  )
}

export default function Collections() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="collections" className="py-32 md:py-48 px-6 md:px-12 lg:px-24 bg-black">
      <div ref={ref} className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
        <div>
          <motion.div
            className="section-label mb-5"
            initial={{ opacity: 0, x: -20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="section-label-dot" />
            <span className="section-label-text">Signal / 002</span>
          </motion.div>
          <div className="overflow-hidden">
            <motion.h2
              className="font-bebas leading-none text-white"
              style={{ fontSize: 'clamp(3rem, 8vw, 6.5rem)' }}
              initial={{ y: '100%' }}
              animate={inView ? { y: 0 } : {}}
              transition={{ delay: 0.1, duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
            >
              LA <span className="text-lime">COLLECTION</span>
            </motion.h2>
          </div>
        </div>

        <motion.a
          href="#"
          className="hidden md:inline-flex items-center gap-2 font-mono text-xs text-white/30 hover:text-lime transition-colors duration-300 tracking-widest uppercase group"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ delay: 0.35, duration: 0.5 }}
        >
          Voir Toutes les Pièces
          <motion.span whileHover={{ x: 3 }} className="inline-block">→</motion.span>
        </motion.a>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-5">
        {products.map((product, index) => (
          <ProductCard key={product.id} product={product} index={index} />
        ))}
      </div>
    </section>
  )
}
