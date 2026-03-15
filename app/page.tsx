'use client'

import { useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Cursor from '@/components/Cursor'
import Loader from '@/components/Loader'
import Navigation from '@/components/Navigation'
import Hero from '@/components/Hero'
import BrandIdentity from '@/components/BrandIdentity'
import Collections from '@/components/Collections'
import MarqueeSignal from '@/components/MarqueeSignal'
import Lookbook from '@/components/Lookbook'
import FeaturedDrop from '@/components/FeaturedDrop'
import BrandDNA from '@/components/BrandDNA'
import Newsletter from '@/components/Newsletter'
import Footer from '@/components/Footer'

export default function Home() {
  const [loading, setLoading] = useState(true)

  return (
    <>
      <Cursor />
      <AnimatePresence mode="wait">
        {loading && (
          <Loader key="loader" onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>
      <AnimatePresence>
        {!loading && (
          <main key="main">
            <Navigation />
            <Hero />
            <BrandIdentity />
            <Collections />
            <MarqueeSignal />
            <Lookbook />
            <FeaturedDrop />
            <BrandDNA />
            <Newsletter />
            <Footer />
          </main>
        )}
      </AnimatePresence>
    </>
  )
}
