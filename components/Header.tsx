'use client';

import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { href: '/', label: 'Acasă' },
  { href: '/despre-noi', label: 'Despre Noi' },
  { href: '/servicii', label: 'Servicii' },
  { href: '/portofoliu', label: 'Portofoliu' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200/50">
      {/* Top bar */}
      <div className="bg-coco-red text-white text-xs sm:text-sm py-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-1 sm:gap-0">
          <span className="font-body font-medium hidden sm:inline">
            Bun venit la Auto Coco Design – Service Auto Timișoara
          </span>
          <div className="flex items-center justify-end sm:justify-end gap-4">
            <a href="tel:0724883617" className="hover:underline">
              0724 883 617
            </a>
            <span>Timișoara</span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <nav className="flex items-center justify-between h-20">
          <Link href="/" className="flex items-center gap-2 group">
            <span className="font-heading text-2xl sm:text-3xl tracking-wide text-coco-black">
              AUTO COCO
            </span>
            <span className="font-heading text-lg sm:text-xl tracking-wide px-2 py-0.5 border-2 border-coco-red text-coco-red">
              DESIGN
            </span>
          </Link>

          {/* Desktop nav */}
          <ul className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body font-semibold text-coco-black hover:text-coco-red transition-colors uppercase text-sm tracking-wide"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>

          <Link
            href="/contact"
            className="hidden lg:inline-block bg-coco-red text-white font-heading text-lg px-6 py-3 uppercase tracking-wide hover:bg-coco-red-dark transition-colors"
          >
            Contact
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="lg:hidden p-2 text-coco-black"
            aria-expanded={mobileOpen}
            aria-label="Meniu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </nav>
      </div>

      {/* Mobile nav */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-white border-t border-gray-200 overflow-hidden"
          >
            <ul className="px-4 py-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3 font-body font-semibold text-coco-black hover:text-coco-red uppercase"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/contact"
                  onClick={() => setMobileOpen(false)}
                  className="block mt-2 bg-coco-red text-white font-heading text-center py-3 uppercase"
                >
                  Contact
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
