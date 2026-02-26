'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

const services = [
  {
    title: 'Reparații Mecanice',
    description:
      'Motor, transmisie, suspensie, frâne – service complet și întreținere periodică.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
    href: '/servicii#mecanice',
    icon: '🔧',
  },
  {
    title: 'Roti și Direcție',
    description:
      'Schimb anvelope, echilibrare, geometrie roți, alinament și suspensie.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80',
    href: '/servicii#roti',
    icon: '🛞',
  },
  {
    title: 'Reparații Electrice',
    description:
      'Diagnostic și reparații la sistemul electric: baterie, faruri, electronice.',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80',
    href: '/servicii#electric',
    icon: '⚡',
  },
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 },
  },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0 },
};

export default function ServicesPreview() {
  return (
    <section className="py-20 sm:py-28 bg-coco-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          className="flex items-end justify-between mb-12 gap-4 flex-wrap"
        >
          <h2 className="font-heading text-4xl sm:text-5xl text-coco-black uppercase">
            Serviciile Noastre
          </h2>
          <Link
            href="/servicii"
            className="font-body font-semibold text-coco-red hover:underline uppercase text-sm"
          >
            Vezi toate →
          </Link>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {services.map((service, i) => (
            <motion.article
              key={service.title}
              variants={item}
              className="group bg-white overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
            >
              <div className="relative aspect-[4/3] overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                  unoptimized
                />
                <div className="absolute top-4 left-4 w-12 h-12 bg-coco-red flex items-center justify-center text-xl">
                  {service.icon}
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-2xl uppercase mb-3 text-coco-black">
                  {service.title}
                </h3>
                <p className="text-gray-600 mb-4 font-body text-sm leading-relaxed">
                  {service.description}
                </p>
                <Link
                  href={service.href}
                  className="inline-block font-heading text-coco-red uppercase text-sm hover:underline"
                >
                  Citește mai mult →
                </Link>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
