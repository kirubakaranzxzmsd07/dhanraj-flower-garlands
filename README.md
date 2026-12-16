# Poomaalai — flower garland website

A one-page site to show your garlands to customers. Scrolling ties a 3D garland flower by flower, customers can pick a style and colour, see your work, and order on WhatsApp.

Built with Next.js, three.js, GSAP and Lenis. The 3D flowers are made in code (`lib/garland.js`), so there are no 3D files to load.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Make it yours

- Shop name, phone, WhatsApp number, address, hours: `data/site.js`
- Garland styles and their colours: `data/garlands.js`
- Photos of your work: put them in `public/work/` and list them in `data/work.js`

The pictures in `public/work/` now are 3D stand-ins. Replace them with real photos of your garlands (portrait, about 800 × 1000).

## Put it online

```bash
npm run build
```

This makes an `out` folder. Upload it to any static host (Vercel, Netlify, GitHub Pages or your cPanel hosting).
