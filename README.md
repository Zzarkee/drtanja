# Dr Tanja — Pedijatrijska ordinacija (React)

Redizajniran sajt ordinacije „Doktorka Tanja“ iz Gornjeg Milanovca, prebačen sa statičkog HTML-a na **React (Vite)**.

## Pokretanje

```bash
npm install       # instalacija zavisnosti (jednom)
npm run dev       # razvojni server -> http://localhost:5173
npm run build     # produkcijski build u dist/
npm run preview   # pregled produkcijskog build-a
```

## Struktura

```
src/
  components/     Header, Footer, Reveal, GrowthCurve, Icon, Shared (PageHero, CtaBanner)
  pages/          Home, About (O nama), Services (Usluge), Contact (Kontakt)
  data/site.js    Centralni podaci: kontakt, usluge, vrednosti, proces  ← ovde se menja sadržaj
  index.css       Design tokeni (boje, tipografija, teme)
  components.css  Stilovi komponenti i layouta
public/images/    Fotografije ordinacije (preuzete sa drtanja.rs)
legacy/           Stari HTML sajt (arhiva)
```

## Šta je urađeno

- **Prebačeno u React** sa react-router-dom (4 stranice), Vite build.
- **Hero sa fotografijom** dr Tatjane u ordinaciji — topao, ljudski, bez „AI“ efekta; blagi ulazni pokret (framer-motion).
- **Topla, mirna paleta** (šalfija-zelena + apricot na kremastoj podlozi), **samo light tema**.
- **Tipografija**: Lora (naslovi) + Plus Jakarta Sans (tekst).
- Manje sekcija, **više slika i manje kartica** — split blokovi slika + kratkog kvalitetnog teksta.
- **Ikonice** (lucide-react) i suptilne scroll-reveal animacije.
- Funkcionalan kontakt formular (mailto), mapa, jedinstven izvor podataka u `src/data/site.js`.
- Sadržaj i fotografije izvučeni sa **drtanja.rs** (dr Tatjana Milošević, spirometrija, radionice, mentalno zdravlje…).

## Napomena o formularu

Kontakt formular trenutno otvara email klijent posetioca (`mailto:`). Za slanje direktno sa sajta,
poveži ga sa servisom kao što je Formspree ili sopstveni backend u `src/pages/Contact.jsx`.
