'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';

const benefits = [
  'Calitate și experiență în fiecare lucrare',
  'Servicii complete – mecanice, roți, electric, coliziuni',
  'Garanție pentru lucrările efectuate',
  'Prețuri transparente, fără surprize',
  'Echipă dedicată și atenție la detalii',
];

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const item = {
  hidden: { opacity: 0, x: -16 },
  show: { opacity: 1, x: 0 },
};

export default function WhyChoose() {
  return (
    <section className="py-20 sm:py-28 bg-coco-black text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Why Choose - asymmetric left block */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl sm:text-5xl text-white uppercase mb-8">
              De ce Auto Coco Design
            </h2>
            <motion.ul
              variants={container}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {benefits.map((benefit) => (
                <motion.li
                  key={benefit}
                  variants={item}
                  className="flex items-start gap-3"
                >
                  <span
                    className="shrink-0 w-6 h-6 mt-0.5 flex items-center justify-center bg-coco-red"
                    aria-hidden
                  >
                    ✓
                  </span>
                  <span className="text-gray-300 font-body">{benefit}</span>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>

          {/* CTA / Form teaser - right block */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-coco-gray p-8 sm:p-10 border-l-4 border-coco-red"
          >
            <h3 className="font-heading text-2xl uppercase mb-4 text-white">
              Contact
            </h3>
            <p className="text-gray-400 mb-6 font-body">
              Completează formularul și te contactăm în cel mai scurt timp pentru
              a discuta nevoile tale.
            </p>
            <Link
              href="/contact"
              className="inline-block bg-coco-red text-white font-heading text-lg px-8 py-4 uppercase tracking-wide hover:bg-coco-red-dark transition-colors"
            >
              Trimite solicitarea
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
