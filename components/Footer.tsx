'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const navLinks = [
  { label: 'Collections', href: '#collections' },
  { label: 'Lookbook', href: '#lookbook' },
  { label: 'Drop', href: '#drop' },
  { label: 'Identité', href: '#identity' },
  { label: 'Signal', href: '#' },
]

const socialLinks = [
  { label: 'Instagram', abbr: 'IG', href: '#' },
  { label: 'Twitter', abbr: 'TW', href: '#' },
  { label: 'TikTok', abbr: 'TT', href: '#' },
  { label: 'Pinterest', abbr: 'PT', href: '#' },
]

export default function Footer() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <footer ref={ref} className="bg-black border-t border-white/5 relative overflow-hidden">
      {/* Subtle background grid */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />

      <div className="relative px-6 md:px-12 lg:px-24 pt-16 pb-8">
        {/* Top section */}
        <div className="flex flex-col lg:flex-row justify-between gap-12 pb-14 border-b border-white/5">
          {/* Brand */}
          <motion.div
            className="max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            <div className="font-bebas text-3xl tracking-widest text-white mb-3">
              BLACK<span className="text-lime">//</span>LIME
            </div>
            <p className="font-mono text-[11px] text-white/25 tracking-[0.3em] uppercase mb-6">
              Porter le Signal
            </p>
            <p className="font-chakra text-xs text-white/30 leading-relaxed">
              Streetwear futuriste né à l&apos;intersection de la culture urbaine et de l&apos;identité digitale. Un signal pour ceux qui bougent autrement.
            </p>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.1, duration: 0.6 }}
          >
            <div className="font-mono text-[10px] text-lime/50 tracking-[0.3em] uppercase mb-5">
              Navigation
            </div>

            <nav className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="font-chakra text-sm text-white/40 hover:text-lime transition-colors duration-300 tracking-wide group flex items-center gap-2"
                >
                  <span className="w-0 group-hover:w-3 h-px bg-lime transition-all duration-300" />
                  {link.label}
                </a>
              ))}
            </nav>
          </motion.div>

          {/* Socials */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <div className="font-mono text-[10px] text-lime/50 tracking-[0.3em] uppercase mb-5">
              Suivre le Signal
            </div>
            <div className="flex flex-col gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  className="flex items-center gap-3 group"
                >
                  <span className="font-mono text-[10px] text-lime/40 tracking-widest w-6 group-hover:text-lime transition-colors duration-300">
                    {social.abbr}
                  </span>
                  <span className="font-chakra text-sm text-white/40 group-hover:text-lime transition-colors duration-300 tracking-wide">
                    {social.label}
                  </span>
                </a>
              ))}
            </div>
          </motion.div>

          {/* Newsletter mini */}
          <motion.div
            className="max-w-xs"
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ delay: 0.3, duration: 0.6 }}
          >
            <div className="font-mono text-[10px] text-lime/50 tracking-[0.3em] uppercase mb-5">
              Recevoir le Signal
            </div>
            <p className="font-chakra text-xs text-white/30 mb-4 leading-relaxed">
              Alertes drops et accès anticipé — sans bruit.
            </p>
            <a
              href="#"
              onClick={(e) => { e.preventDefault(); document.querySelector('#collections')?.scrollIntoView({ behavior: 'smooth' }) }}
              className="font-mono text-xs text-lime border border-lime/30 px-4 py-2.5 hover:bg-lime hover:text-black transition-all duration-300 inline-block tracking-widest uppercase"
            >
              Rejoindre →
            </a>
          </motion.div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 pt-8">
          <motion.div
            className="font-mono text-[11px] text-white/20 tracking-widest"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            © 2026 BLACK//LIME. Tous droits réservés.
          </motion.div>

          <motion.div
            className="flex gap-6"
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ delay: 0.6, duration: 0.5 }}
          >
            <span className="font-mono text-[11px] text-white/15 tracking-widest">
              Marque Concept
            </span>
            <span className="font-mono text-[11px] text-white/15 tracking-widest">
              Projet Portfolio
            </span>
            <span className="font-mono text-[11px] text-lime/30 tracking-widest">
              SS25
            </span>
          </motion.div>
        </div>
      </div>
    </footer>
  )
}
