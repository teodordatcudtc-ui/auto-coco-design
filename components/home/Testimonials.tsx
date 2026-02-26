'use client';

import { motion } from 'framer-motion';

const reviews = [
  {
    quote:
      'Am lăsat mașina la Auto Coco Design după un accident. Am primit un tratament profesional, transparent și rezultatele au depășit așteptările. Recomand cu încredere!',
    author: 'Alexandru M.',
    role: 'Client',
  },
  {
    quote:
      'Serviciu de calitate, prețuri corecte. Echipa știe ce face și comunică clar tot procesul. Mă întorc mereu pentru service și detailing.',
    author: 'Maria P.',
    role: 'Clientă',
  },
];

export default function Testimonials() {
  return (
    <section className="py-20 sm:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-14"
        >
          <p className="font-body text-coco-red font-semibold uppercase text-sm tracking-wider mb-2">
            Ce spun clienții noștri
          </p>
          <h2 className="font-heading text-4xl sm:text-5xl text-coco-black uppercase">
            Recenzii
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {reviews.map((review, i) => (
            <motion.blockquote
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="relative bg-coco-light p-8 sm:p-10 pl-12 sm:pl-14"
            >
              <span
                className="absolute top-6 left-6 text-6xl text-coco-red/30 font-heading leading-none"
                aria-hidden
              >
                „
              </span>
              <p className="font-body text-gray-700 leading-relaxed mb-6 relative z-10">
                {review.quote}
              </p>
              <footer>
                <cite className="not-italic font-heading text-lg text-coco-black">
                  {review.author}
                </cite>
                <span className="text-gray-500 text-sm block">{review.role}</span>
              </footer>
              <div className="flex gap-1 mt-2" aria-hidden>
                {[...Array(5)].map((_, j) => (
                  <span key={j} className="text-coco-red">
                    ★
                  </span>
                ))}
              </div>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
