'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative min-h-[65vh] sm:min-h-[90vh] flex items-center pt-20">
      {/* Background image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
          alt="Auto service profesional"
          fill
          className="object-cover"
          priority
          sizes="100vw"
          unoptimized
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-coco-black/85 via-coco-black/60 to-transparent"
          aria-hidden
        />
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white leading-tight mb-4">
            AUTO COCO{' '}
            <span className="text-coco-red border-b-4 border-coco-red">DESIGN</span>
          </h1>
          <p className="font-body text-xl sm:text-2xl text-gray-300 mb-8 leading-relaxed">
            Singura destinație pentru toate nevoile tale de coliziuni și service
            auto în Timișoara.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link
              href="/servicii"
              className="inline-block bg-coco-red text-white font-heading text-lg px-8 py-4 uppercase tracking-wide hover:bg-coco-red-dark transition-colors text-center"
            >
              Serviciile Noastre
            </Link>
            <Link
              href="/contact"
              className="inline-block border-2 border-white text-white font-heading text-lg px-8 py-4 uppercase tracking-wide hover:bg-white hover:text-coco-black transition-colors text-center"
            >
              Contact
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="w-6 h-10 border-2 border-white/60 rounded-full flex justify-center pt-2"
        >
          <span className="w-1.5 h-1.5 bg-white rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
