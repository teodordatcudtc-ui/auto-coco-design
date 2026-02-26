'use client';

import { useState } from 'react';

export default function ContactForm() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>(
    'idle'
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate form submission - replace with your backend/API
    await new Promise((r) => setTimeout(r, 800));
    setStatus('sent');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h2 className="font-heading text-2xl uppercase text-coco-black mb-6">
        Contact
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label htmlFor="name" className="block font-body font-semibold mb-2">
            Nume complet
          </label>
          <input
            id="name"
            name="name"
            type="text"
            required
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-coco-red transition-colors"
            placeholder="Numele tău"
          />
        </div>
        <div>
          <label htmlFor="phone" className="block font-body font-semibold mb-2">
            Telefon
          </label>
          <input
            id="phone"
            name="phone"
            type="tel"
            required
            className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-coco-red transition-colors"
            placeholder="0724 883 617"
          />
        </div>
      </div>

      <div>
        <label htmlFor="email" className="block font-body font-semibold mb-2">
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-coco-red transition-colors"
          placeholder="email@exemplu.ro"
        />
      </div>

      <div>
        <label htmlFor="vehicle" className="block font-body font-semibold mb-2">
          Mașină (marcă, model, an)
        </label>
        <input
          id="vehicle"
          name="vehicle"
          type="text"
          className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-coco-red transition-colors"
          placeholder="ex: BMW Seria 3, 2019"
        />
      </div>

      <div>
        <label htmlFor="message" className="block font-body font-semibold mb-2">
          Mesaj
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          className="w-full px-4 py-3 border border-gray-300 focus:outline-none focus:border-coco-red transition-colors resize-none"
          placeholder="Descrie nevoile tale..."
        />
      </div>

      <button
        type="submit"
        disabled={status === 'sending'}
        className="w-full sm:w-auto bg-coco-red text-white font-heading text-lg px-10 py-4 uppercase hover:bg-coco-red-dark transition-colors disabled:opacity-70 disabled:cursor-not-allowed"
      >
        {status === 'sending'
          ? 'Se trimite...'
          : status === 'sent'
          ? 'Mesaj trimis'
          : 'Trimite solicitarea'}
      </button>

      {status === 'sent' && (
        <p className="text-green-600 font-body">
          Mulțumim! Te vom contacta în cel mai scurt timp.
        </p>
      )}
      {status === 'error' && (
        <p className="text-red-600 font-body">
          A apărut o eroare. Te rugăm să încerci din nou sau să ne contactezi
          telefonic.
        </p>
      )}
    </form>
  );
}
