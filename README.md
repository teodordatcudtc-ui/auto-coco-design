# Auto Coco Design – Site Web

Site web profesional multi-pagină pentru **Auto Coco Design**, service auto din Timișoara.

## Stack

- **Next.js 14** (App Router) – framework React pentru SSR, routing și optimizări
- **TypeScript** – tipizare statică
- **Tailwind CSS** – styling utilitar și design responsive
- **Framer Motion** – animații și interacțiuni

## Structură pagini

| Rută         | Pagină       | Descriere                        |
|-------------|--------------|----------------------------------|
| `/`         | Acasă        | Hero, servicii, despre, recenzii |
| `/despre-noi` | Despre Noi | Prezentare echipă și valori      |
| `/servicii` | Servicii     | Oferta de servicii               |
| `/portofoliu` | Portofoliu | Galerie lucrări                  |
| `/contact`  | Contact      | Formular + Google Maps           |

## Comenzi de rulat

```bash
# Instalare dependențe
npm install

# Mod development (cu hot reload)
npm run dev

# Build pentru producție
npm run build

# Rulare build de producție
npm start

# Lint
npm run lint
```

## Configurare pre-deploy

1. **metadataBase** – În `app/layout.tsx`, `metadataBase` este setat la `https://autococodesign.ro`. Schimbă domeniul dacă este altul.

2. **Sitemap & Robots** – În `app/sitemap.ts` și `app/robots.ts`, URL-ul de bază este `https://autococodesign.ro`. Actualizează dacă e cazul.

3. **Imagini** – Site-ul folosește imagini de pe Unsplash. Pentru producție, înlocuiește cu imagini proprii și adaugă domeniile în `next.config.js` > `images.remotePatterns`.

4. **Formular contact** – `ContactForm` simulează trimiterea. Conectează-l la un backend/API (ex: Resend, Formspree) sau la serviciul tău de email.

## Design

- Paletă: roșu (#B91C1C), negru (#0F0F0F), alb/gri
- Layout-uri asimetrice, secțiuni cu identitate vizuală distinctă
- Animații cu Framer Motion (fade-in, stagger)
- Responsive – mobile-first

## Checklist post-generare

- [ ] Rulează `npm install`
- [ ] Rulează `npm run dev` și verifică site-ul la `http://localhost:3000`
- [ ] Testează pe mobil (Chrome DevTools sau dispozitiv real)
- [ ] Verifică toate linkurile de navigare
- [ ] Verifică formularul de contact (conectare la backend)
- [ ] Înlocuiește imaginile placeholder cu foto proprii
- [ ] Actualizează metadataBase, sitemap și robots cu domeniul final
- [ ] Configurează variabilele de mediu pentru producție (dacă e cazul)
- [ ] Rulează `npm run build` și verifică că nu apar erori
