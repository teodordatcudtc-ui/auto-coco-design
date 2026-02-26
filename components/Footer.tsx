'use client';

import Link from 'next/link';

const services = [
  'Reparații Mecanice',
  'Roti și Direcție',
  'Reparații Electrice',
  'Reparații Coliziuni',
];

const sitemap = [
  { href: '/', label: 'Acasă' },
  { href: '/despre-noi', label: 'Despre Noi' },
  { href: '/portofoliu', label: 'Portofoliu' },
  { href: '/contact', label: 'Contact' },
];

export default function Footer() {
  return (
    <footer className="bg-coco-black text-white">
      {/* Newsletter */}
      <div className="border-b border-gray-700/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h3 className="font-heading text-xl uppercase mb-1">
                Ultimele Noutăți
              </h3>
              <p className="text-gray-400 text-sm">
                Abonează-te pentru oferte, reduceri și sfaturi utile.
              </p>
            </div>
            <form
              className="flex gap-2 flex-1 md:max-w-md"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="Email"
                className="flex-1 px-4 py-3 bg-gray-800 border border-gray-600 text-white placeholder-gray-500 focus:outline-none focus:border-coco-red transition-colors"
                aria-label="Email pentru newsletter"
              />
              <button
                type="submit"
                className="bg-coco-red px-6 py-3 font-heading uppercase hover:bg-coco-red-dark transition-colors"
              >
                Abonare
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <Link href="/" className="inline-block mb-4">
              <span className="font-heading text-2xl text-white">AUTO COCO</span>
              <span className="font-heading text-xl text-coco-red border-2 border-coco-red px-2 ml-1">
                DESIGN
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-4">
              Service auto profesional în Timișoara. Calitate, experiență și
              angajament pentru mașina ta.
            </p>
            <a
              href="tel:0724883617"
              className="text-coco-red font-semibold hover:underline"
            >
              0724 883 617
            </a>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-lg uppercase mb-4 text-white">
              Serviciile Noastre
            </h4>
            <ul className="space-y-2">
              {services.map((s) => (
                <li key={s}>
                  <span className="text-coco-red mr-2">✓</span>
                  <span className="text-gray-400">{s}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Sitemap */}
          <div>
            <h4 className="font-heading text-lg uppercase mb-4 text-white">
              Harta Site
            </h4>
            <ul className="space-y-2">
              {sitemap.map((link) => (
                <li key={link.href}>
                  <span className="text-coco-red mr-2">✓</span>
                  <Link
                    href={link.href}
                    className="text-gray-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-lg uppercase mb-4 text-white">
              Contact
            </h4>
            <ul className="space-y-3 text-gray-400 text-sm">
              <li>
                <a href="tel:0724883617" className="hover:text-white">
                  0724 883 617
                </a>
              </li>
              <li>Timișoara, România</li>
              <li>
                <Link href="/contact" className="hover:text-white">
                  Trimite un mesaj
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 pt-8 border-t border-gray-800 flex flex-col sm:flex-row justify-between items-center gap-4 text-gray-500 text-sm">
          <p>
            © {new Date().getFullYear()} Auto Coco Design. Toate drepturile
            rezervate.
          </p>
          <div className="flex gap-6">
            <Link href="/contact" className="hover:text-white">
              Politica de Confidențialitate
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
