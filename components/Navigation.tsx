'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const navItems = [
  { label: 'Collections', href: '#collections', num: '01' },
  { label: 'Lookbook', href: '#lookbook', num: '02' },
  { label: 'Drop', href: '#drop', num: '03' },
  { label: 'Identité', href: '#identity', num: '04' },
]

export default function Navigation() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const lastScrollY = useRef(0)

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      if (y > 180) {
        setHidden(y > lastScrollY.current && y > 250)
      } else {
        setHidden(false)
      }
      lastScrollY.current = y
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <motion.header
        className={`fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5 flex justify-between items-center transition-colors duration-500 ${
          scrolled && !menuOpen
            ? 'bg-black/92 backdrop-blur-xl border-b border-white/[0.055]'
            : ''
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: hidden && !menuOpen ? -100 : 0, opacity: 1 }}
        transition={{ duration: 0.45, ease: [0.76, 0, 0.24, 1] }}
      >
        {/* Logo */}
        <a
          href="#"
          className="font-bebas text-xl tracking-widest relative z-[60] group"
          onClick={closeMenu}
        >
          <span className="text-white group-hover:text-white/75 transition-colors duration-300">BLACK</span>
          <span className="text-lime group-hover:text-lime/80 transition-colors duration-300">//</span>
          <span className="text-white group-hover:text-white/75 transition-colors duration-300">LIME</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="relative font-mono text-[11px] tracking-[0.25em] text-white/40 hover:text-white transition-colors duration-300 uppercase group py-1 px-0"
            >
              {/* Number — appears on hover */}
              <motion.span
                className="inline-block text-lime/0 group-hover:text-lime/60 transition-colors duration-300 mr-1 text-[9px]"
              >
                {item.num}
              </motion.span>
              {item.label}
              {/* Underline: grows from left */}
              <span className="absolute bottom-0 left-0 h-px bg-lime origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-400 ease-out w-full" />
            </a>
          ))}
        </nav>

        {/* Burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-[60] flex flex-col justify-center items-end gap-[5px]"
          style={{ width: 40, height: 32 }}
          aria-label="Menu"
        >
          <motion.span
            className="block h-px bg-white"
            style={{ width: 28 }}
            animate={{ rotate: menuOpen ? -45 : 0, y: menuOpen ? 6 : 0 }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          />
          <motion.span
            className="block h-px bg-lime"
            style={{ width: 18 }}
            animate={{ width: menuOpen ? 0 : 18, opacity: menuOpen ? 0 : 1 }}
            transition={{ duration: 0.2 }}
          />
          <motion.span
            className="block h-px bg-white"
            style={{ width: 28 }}
            animate={{ rotate: menuOpen ? 45 : 0, y: menuOpen ? -6 : 0 }}
            transition={{ duration: 0.38, ease: [0.76, 0, 0.24, 1] }}
          />
        </button>
      </motion.header>

      {/* ── Fullscreen menu ── */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="fixed inset-0 z-40 bg-black overflow-hidden"
            initial={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            animate={{ clipPath: 'circle(180% at calc(100% - 2.5rem) 2.5rem)' }}
            exit={{ clipPath: 'circle(0% at calc(100% - 2.5rem) 2.5rem)' }}
            transition={{ duration: 0.82, ease: [0.76, 0, 0.24, 1] }}
          >
            {/* Subtle grid */}
            <div className="absolute inset-0 grid-bg opacity-20" />

            {/* Glow accent — bottom left */}
            <div
              className="absolute -bottom-32 -left-32 w-[480px] h-[480px] rounded-full pointer-events-none"
              style={{
                background: 'radial-gradient(circle, rgba(107,237,28,0.045) 0%, transparent 70%)',
              }}
            />

            {/* Faint "SIGNAL" bg text */}
            <div
              className="absolute right-0 bottom-0 font-bebas leading-none text-white/[0.017] select-none pointer-events-none translate-x-[8%] translate-y-[5%]"
              style={{ fontSize: 'clamp(8rem, 22vw, 20rem)' }}
            >
              SIGNAL
            </div>

            {/* Animated bottom separator */}
            <motion.div
              className="absolute left-0 right-0 h-px bg-white/[0.05]"
              style={{ bottom: '17%' }}
              initial={{ scaleX: 0, originX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.45, duration: 0.7 }}
            />

            <div className="relative h-full flex flex-col justify-center px-8 md:px-16 lg:px-24">
              {/* Items */}
              {navItems.map((item, i) => (
                <div key={item.label} className="overflow-hidden">
                  <motion.div
                    initial={{ y: 110, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: 70, opacity: 0 }}
                    transition={{
                      delay: i * 0.065 + 0.14,
                      duration: 0.65,
                      ease: [0.76, 0, 0.24, 1],
                    }}
                  >
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      className="group flex items-baseline gap-5 py-3 md:py-4 border-b border-white/[0.04] last:border-0"
                    >
                      <span className="font-mono text-xs text-lime/25 tracking-widest w-7 flex-shrink-0 group-hover:text-lime/70 transition-colors duration-400">
                        {item.num}
                      </span>
                      <span
                        className="font-bebas leading-[0.88] text-white/75 group-hover:text-white transition-colors duration-350 tracking-wide"
                        style={{ fontSize: 'clamp(3rem, 9vw, 7.5rem)' }}
                      >
                        {item.label}
                      </span>
                      <motion.span
                        className="ml-auto font-mono text-base text-lime/0 group-hover:text-lime/50 transition-colors duration-300"
                        whileHover={{ x: 5 }}
                      >
                        →
                      </motion.span>
                    </a>
                  </motion.div>
                </div>
              ))}

              {/* Bottom bar */}
              <motion.div
                className="absolute bottom-[10%] left-8 md:left-16 lg:left-24 right-8 flex justify-between items-end"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ delay: 0.52, duration: 0.5 }}
              >
                <div className="flex gap-7">
                  {['Instagram', 'Twitter', 'TikTok'].map((s) => (
                    <a
                      key={s}
                      href="#"
                      className="font-mono text-[11px] text-white/22 hover:text-lime transition-colors duration-300 uppercase tracking-widest"
                    >
                      {s}
                    </a>
                  ))}
                </div>
                <div className="font-mono text-right hidden md:block">
                  <div className="text-[10px] text-white/18 tracking-widest">BLACK//LIME</div>
                  <div className="text-[10px] text-lime/28 tracking-widest">PE 2026</div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
