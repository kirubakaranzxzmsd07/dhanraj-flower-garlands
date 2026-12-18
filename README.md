# Dhanraj Flower Garlands — website

A one-page site for the shop in Srirangam. Tamil first, with an English switch in the header. Scrolling ties a 3D garland flower by flower, customers pick a style and colour, see your work, and order on WhatsApp.

Built with Next.js, three.js, GSAP and Lenis. The 3D flowers are made in code (`lib/garland.js`), so there are no 3D files to load.

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:3000

## Make it yours

- Shop name, phone, WhatsApp number, address, hours: `data/site.js`
- All page text in Tamil and English: `data/text.js`
- Garland styles and their colours: `data/garlands.js`
- Photos of your work: add them on the admin page (below)
- The thank-you photo at the end: `public/vanakkam.jpg`

Text is written as `{ ta: 'தமிழ்', en: 'English' }`, so you can change both languages in one place.

## Admin page for "Our work" photos

The owner signs in at `/admin` (or taps the small lock next to "Created by VYDRAN" at the bottom of the site) to add, change or delete photos. Each photo gets a category from the occasions in `data/garlands.js`. Phone photos are made smaller before upload. Until the first photo is added, the site shows the 3D samples from `data/work.js`.

The photos are kept in Supabase (free plan). One-time setup:

1. Make a project at [supabase.com](https://supabase.com).
2. Open `supabase.sql`, change `owner@example.com` (2 places) to the owner's email, paste it into **SQL Editor** and press **Run**.
3. **Authentication → Users → Add user → Create new user**: the same email and a password, with **Auto Confirm User** ticked.
4. **Authentication → Sign In / Providers**: turn off **Allow new users to sign up**.
5. Make a file `.env.local` next to `package.json` with your project URL and publishable key (from the **Connect** button):

   ```
   NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxx
   ```

6. Restart `npm run dev` and open http://localhost:3000/admin

If you host on Vercel or Netlify, add the same two lines there as environment variables.

A free Supabase project pauses after a week with no activity. If the photos stop showing, open the project in Supabase and press **Resume**.

## Put it online

```bash
npm run build
```

This makes an `out` folder. Upload it to any static host (Vercel, Netlify, GitHub Pages or your cPanel hosting).
