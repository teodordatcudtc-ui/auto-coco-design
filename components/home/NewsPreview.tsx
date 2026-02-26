'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import Image from 'next/image';

const posts = [
  {
    title: 'Cum alegi cel mai bun service pentru reparații coliziuni',
    excerpt:
      'Ghid practic pentru a selecta un atelier de încredere și a evita surprizele neplăcute.',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=600&q=80',
    tag: 'REPARAȚII',
  },
  {
    title: 'Când să schimbi anvelopele – semne de uzură',
    excerpt:
      'Când și cum să verifici uzura anvelopelor pentru siguranța ta pe drum.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=600&q=80',
    tag: 'ROȚI',
  },
  {
    title: 'Probleme electrice la mașină – ce verifică mecanicul',
    excerpt:
      'Baterie, alternator, faruri – cum diagnosticăm și rezolvăm defecțiunile electrice.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=600&q=80',
    tag: 'ELECTRIC',
  },
];

export default function NewsPreview() {
  return (
    <section className="py-20 sm:py-28 bg-coco-gray">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <p className="font-body text-coco-red font-semibold uppercase text-sm tracking-wider mb-2">
            Sfaturi și noutăți
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-white uppercase">
            Ultimele articole
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post, i) => (
            <motion.article
              key={post.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white overflow-hidden"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <span className="absolute top-4 left-4 bg-coco-red text-white text-xs font-heading px-3 py-1 uppercase">
                  {post.tag}
                </span>
              </div>
              <div className="p-6">
                <h3 className="font-heading text-xl uppercase mb-2 text-coco-black group-hover:text-coco-red transition-colors">
                  {post.title}
                </h3>
                <p className="text-gray-600 text-sm font-body mb-4 line-clamp-2">
                  {post.excerpt}
                </p>
                <Link
                  href="/servicii"
                  className="font-heading text-coco-red uppercase text-sm hover:underline"
                >
                  Citește mai mult →
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <Link
            href="/servicii"
            className="inline-block border-2 border-white text-white font-heading px-8 py-4 uppercase hover:bg-white hover:text-coco-black transition-colors"
          >
            Vezi toate articolele
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
