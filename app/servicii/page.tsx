import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Servicii',
  description:
    'Serviciile Auto Coco Design: reparații mecanice, roți, electric, coliziuni. Service auto complet în Timișoara.',
};

const services = [
  {
    id: 'mecanice',
    title: 'Reparații Mecanice',
    description:
      'Service complet pentru motor, transmisie, suspensie și frâne. Întreținere periodică, verificări tehnice și reparații de orice complexitate. Folosim echipamente moderne și piese de calitate pentru mașina ta.',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
  },
  {
    id: 'roti',
    title: 'Roti și Direcție',
    description:
      'Schimb de anvelope, echilibrare, geometrie roți și alinament. Verificări și reparații la suspensie, bielete, amortizoare. Asigură stabilitatea și siguranța vehiculului tău.',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80',
  },
  {
    id: 'electric',
    title: 'Reparații Electrice',
    description:
      'Diagnostic și reparații la sistemul electric al mașinii: baterie, alternator, starter, faruri, siguranțe. Rezolvăm defecțiunile electrice și electronice pentru a menține vehiculul în stare bună.',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80',
  },
  {
    id: 'coliziuni',
    title: 'Reparații Coliziuni',
    description:
      'Recuperăm vehiculul tău la starea inițială după un accident. Folosim tehnici moderne, echipamente de calitate și materiale premium. Fiecare reparație este acompaniată de un proces transparent și o garanție de încredere.',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
  },
];

export default function ServiciiPage() {
  return (
    <div className="pt-24 sm:pt-32">
      {/* Hero */}
      <section className="relative min-h-[45vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
            alt="Servicii Auto Coco Design"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-coco-black/70" aria-hidden />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-white uppercase">
            Serviciile Noastre
          </h1>
          <p className="font-body text-xl text-gray-300 mt-4 max-w-2xl">
            Oferim servicii complete pentru vehiculul tău.
          </p>
        </div>
      </section>

      {/* Services list - alternating layout */}
      <section className="py-20 sm:py-28">
        {services.map((service, i) => (
          <div
            key={service.id}
            id={service.id}
            className={`py-16 sm:py-24 ${
              i % 2 === 0 ? 'bg-white' : 'bg-coco-light'
            }`}
          >
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center ${
                  i % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative aspect-video lg:aspect-[4/3] overflow-hidden">
                    <Image
                      src={service.image}
                      alt={service.title}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 50vw"
                    />
                  </div>
                </div>
                <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="font-heading text-4xl text-coco-black uppercase mb-4">
                    {service.title}
                  </h2>
                  <p className="text-gray-700 font-body leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block mt-6 bg-coco-red text-white font-heading px-6 py-3 uppercase hover:bg-coco-red-dark transition-colors"
                  >
                    Solicită ofertă
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>

      {/* CTA */}
      <section className="py-16 bg-coco-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl uppercase mb-4">
            Contact
          </h2>
          <p className="text-gray-400 font-body mb-6 max-w-2xl mx-auto">
            Completează formularul din pagină sau sună-ne pentru a discuta
            nevoile tale.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-coco-red text-white font-heading text-lg px-8 py-4 uppercase hover:bg-coco-red-dark transition-colors"
          >
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
