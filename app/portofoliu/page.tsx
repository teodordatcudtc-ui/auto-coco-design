import { Metadata } from 'next';
import Image from 'next/image';

export const metadata: Metadata = {
  title: 'Portofoliu',
  description:
    'Lucrări realizate de Auto Coco Design: reparații mecanice, roți, electric, coliziuni. Vezi rezultatele și calitatea serviciilor noastre.',
};

const projects = [
  {
    title: 'Reparație coliziune frontală',
    category: 'Coliziuni',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80',
  },
  {
    title: 'Reparație motor și distribuție',
    category: 'Mecanice',
    image: 'https://images.unsplash.com/photo-1486262715619-67b85e0b08d3?w=800&q=80',
  },
  {
    title: 'Geometrie roți și schimb anvelope',
    category: 'Roti',
    image: 'https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?w=800&q=80',
  },
  {
    title: 'Reparații sistem electric – baterie și alternator',
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1625047509168-a7026f36de04?w=800&q=80',
  },
  {
    title: 'Reparație portieră laterală',
    category: 'Coliziuni',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=800&q=80',
  },
  {
    title: 'Restaurarie faruri și faruri LED',
    category: 'Electric',
    image: 'https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=800&q=80',
  },
];

export default function PortofoliuPage() {
  return (
    <div className="pt-24 sm:pt-32">
      {/* Hero */}
      <section className="relative min-h-[40vh] flex items-end">
        <div className="absolute inset-0 z-0">
          <Image
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=1920&q=80"
            alt="Portofoliu Auto Coco Design"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
          <div className="absolute inset-0 bg-coco-black/70" aria-hidden />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 w-full pb-16">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl text-white uppercase">
            Portofoliu
          </h1>
          <p className="font-body text-xl text-gray-300 mt-4 max-w-2xl">
            Lucrări realizate cu pasiune și atenție la detalii.
          </p>
        </div>
      </section>

      {/* Gallery - masonry-like asymmetric grid */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, i) => (
              <article
                key={project.title}
                className="group relative overflow-hidden bg-coco-black"
              >
                <div
                  className={`relative overflow-hidden ${
                    i % 4 === 0 ? 'aspect-square' : i % 3 === 0 ? 'aspect-[4/5]' : 'aspect-[4/3]'
                  }`}
                >
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover opacity-90 group-hover:opacity-70 group-hover:scale-105 transition-all duration-500"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-coco-black/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-coco-red text-sm font-heading uppercase">
                      {project.category}
                    </span>
                    <h3 className="font-heading text-xl text-white uppercase mt-1">
                      {project.title}
                    </h3>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
