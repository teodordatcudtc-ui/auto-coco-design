import { Metadata } from 'next';
import ContactForm from '@/components/contact/ContactForm';

export const metadata: Metadata = {
  title: 'Contact',
  description:
    'Contactează Auto Coco Design pentru estimări gratuite, programări sau informații. Timișoara – 0724 883 617.',
};

export default function ContactPage() {
  return (
    <div className="pt-24 sm:pt-32">
      {/* Hero */}
      <section className="py-16 sm:py-20 bg-coco-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h1 className="font-heading text-5xl sm:text-6xl md:text-7xl uppercase">
            Contact
          </h1>
          <p className="font-body text-xl text-gray-400 mt-4 max-w-2xl">
            Trimite-ne un mesaj sau sună-ne pentru orice nevoie de service.
          </p>
        </div>
      </section>

      {/* Content - form + map + info */}
      <section className="py-20 sm:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Form + contact info */}
            <div>
              <ContactForm />
              <div className="mt-12 p-6 bg-coco-light border-l-4 border-coco-red">
                <h3 className="font-heading text-xl uppercase mb-4 text-coco-black">
                  Informații de contact
                </h3>
                <ul className="space-y-3 font-body text-gray-700">
                  <li>
                    <strong>Telefon:</strong>{' '}
                    <a href="tel:0724883617" className="text-coco-red hover:underline">
                      0724 883 617
                    </a>
                  </li>
                  <li>
                    <strong>Adresă:</strong> Timișoara, România
                  </li>
                  <li>
                    <strong>Program:</strong> Luni – Vineri: 8:00 – 18:00,
                    Sâmbătă: 9:00 – 14:00
                  </li>
                </ul>
              </div>
            </div>

            {/* Google Maps Embed - EXACT code from user */}
            <div className="relative w-full overflow-hidden rounded-lg shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1314.6565831131863!2d21.19912970232109!3d45.71785049827597!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47455daa1e74ae81%3A0x5688b45f9653e75!2sAuto%20Coco%20Design!5e0!3m2!1sen!2sro!4v1772091276253!5m2!1sen!2sro"
                width="600"
                height="450"
                style={{ border: 0, width: '100%', height: '100%', minHeight: 450 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Locația Auto Coco Design pe Google Maps"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
