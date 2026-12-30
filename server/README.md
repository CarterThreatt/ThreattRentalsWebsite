# Threatt Rentals website: server

Express + MongoDB API for the React site in `../frontend`. Express 5, cors, helmet, Joi validation, Mongoose, dotenv.

## Collections and routes

| Route | Holds |
| --- | --- |
| `/api/listings` | Homes for rent. Hidden ones only go to signed in admins. `/:id/photos` adds and removes photos, `/:id/arrange` sets their order and cover |
| `/api/people` | "Who you'll talk to" on the About page |
| `/api/announcements` | Announcement bars |
| `/api/settings/details` | The phone, email, address and links used across the site (Site Details tab) |
| `/api/content` | Words and photos changed with "Edit this page" |
| `/api/forms/contact` | The contact form (saved as a message and emailed). Availability alerts go to Rafter instead: the address is on the Site Details tab |
| `/api/health` | What Render checks to know the server is up |

Anyone can `GET` what the site shows. Changes need a signed in admin with access to that part of the site.
Dates are saved as `"YYYY-MM-DD"` text so they never shift a day because of time zones.

## What it sets up by itself

The first time it starts, it adds Carter to the team list, one announcement (turned off), and a few short addresses
like `/portal` and `/pay` on the Redirects tab. All of them can be changed or deleted in the admin, and they don't come back.

## Run it on your computer

1. `npm install`
2. Copy `.env.example` to `.env` and fill in `MONGODB_URI` and `ADMIN_KEY`
3. `npm start`. The server runs at http://localhost:3001

To keep test homes out of the real site, set `MONGODB_DB=threattrentals-test` in your `.env`.

## Photos

Uploaded photos are saved in `public/images`, which on Render is a disk that survives deploys. `site-images/` holds the
email logo, the share picture, the drone photo and the first headshot. Each start copies any that aren't on the disk yet and never replaces one.

## Admin accounts

The first time `/admin` opens, it asks for `ADMIN_KEY` and makes the super admin. After that, the super admin adds everyone
else on the Users tab and picks what each person can change. `ADMIN_KEY` also signs everyone's sign in, so keep it
secret. Changing it signs everyone out (their passwords still work).
