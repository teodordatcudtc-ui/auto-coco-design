'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

export default function AboutPreview() {
  return (
    <section className="py-20 sm:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Asymmetric image block */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative aspect-[4/5] lg:aspect-[3/4]">
              <Image
                src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80"
                alt="Auto Coco Design - Service auto Timișoara"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
                unoptimized
              />
              <div
                className="absolute bottom-0 left-0 bg-coco-red px-6 py-4 -translate-y-4 translate-x-4"
                aria-hidden
              >
                <span className="font-heading text-2xl text-white uppercase">
                  Experiență & Calitate
                </span>
              </div>
            </div>
          </motion.div>

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl sm:text-5xl text-coco-red uppercase mb-6">
              Despre Auto Coco Design
            </h2>
            <div className="space-y-4 text-gray-700 font-body leading-relaxed">
              <p>
                Auto Coco Design este service-ul tău de încredere pentru
                reparații mecanice, roți, electrice și coliziuni în Timișoara.
                Combinăm tehnică modernă cu atenție la detalii și angajament
                față de client.
              </p>
              <p>
                Indiferent dacă ai nevoie de reparații după un accident, roți,
                electric sau întreținere mecanică, echipa noastră te asigură un
                serviciu profesional, transparent și de calitate.
              </p>
            </div>
            <Link
              href="/despre-noi"
              className="inline-block mt-8 bg-coco-red text-white font-heading text-lg px-8 py-4 uppercase tracking-wide hover:bg-coco-red-dark transition-colors"
            >
              Află mai mult
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
