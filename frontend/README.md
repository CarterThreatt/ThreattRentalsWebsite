# Threatt Rentals website: frontend

A React app (Create React App) with `BrowserRouter`, a `Layout` and `Outlet`, one folder per component or page with its own
CSS, and axios calls to the server named in `src/config.js`.

## Pages

Home, Homes (`/listings`, and each home at `/listings/<web address>`), How to apply, Tenants, About, Contact, Legal, and Admin (`/admin`).

Homes, the team and announcements come from the server. Every other word can be changed right on the site with
**Edit this page**. What's written in the page files shows until someone saves a change. The phone, email, address and links
come from the admin page's **Site Details** tab (`src/site.js` has the starting values).

## Run it

1. `npm install`
2. Start the server (see `../server/README.md`)
3. `npm start`. It uses http://localhost:3001 by itself (`.env.development`). The built site uses `LIVE_API` in `src/config.js`.

`npm run build` also runs `scripts/seo-build.js`: each page and home gets its own title, description and share picture,
plus `sitemap.xml`, `robots.txt`, forwarding pages for the Redirects tab, and the page's words built into its HTML for Google.

## Design

From the Threatt Rentals Brand Guidelines (Dropbox: Threatt/Logos/Threatt Rentals):

- Archivo for everything, with Archivo Expanded for headlines and phone numbers. The files are in `public/fonts`.
- Black, Cream, Soft tan, Khaki and Burlap, set at the top of `src/index.css` (with a dark mode)
- Sentence case, lined up on the left. "Equal Housing Opportunity" is in the footer of every page.
- The field rows are drawn live from the numbers in the brand's own Low Strip artwork (`src/components/motion/rows.js`).
  Keep words and the logo off them, and don't make them shorter than 13.34% of their width.

## Motion

Everything is in `src/components/motion`, plus the homepage's `Hero.jsx` (the sunrise) and `House.jsx` (the house that gets
built). After the entrance, things move only as you scroll. It all holds still for visitors with Reduce Motion turned
on, while someone is using "Edit this page", and in the copy built for Google.
