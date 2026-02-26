import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Despre Noi',
  description:
    'Auto Coco Design – echipa și filosofia noastră. Service auto de încredere în Timișoara cu experiență și angajament pentru calitate.',
};

export default function DespreNoiPage() {
  return (
    <div className="pt-24 sm:pt-32">
      {/* Hero section - asymmetric */}
      <section className="relative min-h-[50vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1920&q=80"
            alt="Auto Coco Design - echipa"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-coco-black/70" aria-hidden />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-white uppercase">
            Despre Noi
          </h1>
          <p className="font-body text-xl text-gray-300 mt-4 max-w-2xl">
            Experiență, calitate și angajament pentru mașina ta.
          </p>
        </div>
      </section>

      {/* Content - asymmetric layout */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            <div className="lg:col-span-3">
              <h2 className="font-heading text-3xl sm:text-4xl text-coco-red uppercase mb-6">
                Cine suntem
              </h2>
              <div className="space-y-6 text-gray-700 font-body leading-relaxed">
                <p>
                  Auto Coco Design este un service auto profesional din Timișoara,
                  dedicat clienților care doresc reparații de calitate, transparență
                  și tratament corect.
                </p>
                <p>
                  Oferim servicii complete: reparații mecanice, roți și direcție,
                  reparații electrice și coliziuni. Fiecare vehicul este tratat cu
                  atenție și profesionalism, iar rezultatele vorbesc de la sine.
                </p>
                <p>
                  Credem în muncă bine făcută, comunicare clară și relații de
                  lungă durată cu clienții noștri. De aceea ne străduim să depășim
                  așteptările în fiecare proiect.
                </p>
              </div>
            </div>
            <div className="lg:col-span-2">
              <div className="bg-coco-black text-white p-8 sm:p-10 border-l-4 border-coco-red">
                <h3 className="font-heading text-2xl uppercase mb-6">
                  Valorile noastre
                </h3>
                <ul className="space-y-4">
                  {[
                    'Calitate în fiecare lucrare',
                    'Transparență și comunicare',
                    'Garanție pentru serviciile oferite',
                    'Respect față de timpul clientului',
                  ].map((value) => (
                    <li key={value} className="flex items-center gap-3">
                      <span className="w-8 h-8 bg-coco-red flex items-center justify-center shrink-0">
                        ✓
                      </span>
                      <span className="text-gray-300">{value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 bg-coco-red">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="font-heading text-3xl sm:text-4xl text-white uppercase mb-4">
            Ai nevoie de un service de încredere?
          </h2>
          <p className="text-white/90 font-body mb-6 max-w-2xl mx-auto">
            Contactează-ne pentru orice nevoie de service sau mai multe
            informații.
          </p>
          <Link
            href="/contact"
            className="inline-block bg-white text-coco-red font-heading text-lg px-8 py-4 uppercase hover:bg-coco-light transition-colors"
          >
            Contact
          </Link>
        </div>
      </section>
    </div>
  );
}
