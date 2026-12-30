# ThreattRentalsWebsite

The Threatt Rentals website (threattrentals.com): a React app with an Express + MongoDB server.
It's built the same way as the Ellis Thomas Properties, MDSF, RHSDF and Rafter websites, with "Edit this page" and an admin page.

- `frontend/` is the React site (Create React App, a Render Static Site)
- `server/` is the API and photo storage (Express, Joi, Mongoose, a Render Web Service)
- `render.yaml` sets up both on Render as one Blueprint

Each folder has its own README with the details.

## Putting it online

1. **GitHub.** This folder is already connected to the `ThreattRentalsWebsite` repo. In this folder:

   ```
   git add .
   git commit -m "Threatt Rentals website"
   git push -u origin main
   ```

2. **Render.** New > Blueprint, and pick the repo. It makes both services, the photo disk, the admin key and the
   custom domain. It asks for:
   - `MONGODB_URI`: a MongoDB Atlas connection string. The one from another of your websites works, because this site
     always uses its own database, `threattrentals`. (Atlas needs Network Access open to `0.0.0.0/0`.)
   - `MAIL_USER`: the Google Workspace account that sends the website's email, like `carter@threattrentals.com`
   - `MAIL_PASS`: an App Password for that account (Google Account > Security > App passwords)
   - `SITE_DEPLOY_HOOK`: leave it blank for now (step 5)

3. **Your admin account.** In Render, open `threattrentals-api` > Environment and copy `ADMIN_KEY`. Go to `/admin` on
   the site, paste it as the setup key, and choose your email and password. You only do this once.

4. **DNS.** Where threattrentals.com's DNS is managed: `A` record `@` to `216.24.57.1`, and `CNAME` `www` to the
   Static Site's onrender.com address. Remove any `AAAA` records on `@`. Leave `portal` and the email (`MX`) records alone.

5. **Optional, for Google.** Copy the Static Site's Deploy Hook (Settings) into the server's `SITE_DEPLOY_HOOK`.
   Homes you add always show on the site right away. This also rebuilds the copy Google and link previews read.

## First things to do in the admin

- **Homes**: add each open home and its photos
- **Site Details**: check the phone, email and links. Add the application link when you have one. Until then,
  Apply buttons open the Contact page.
- **Legal Pages**: read the draft, then set its effective date
- **Our Team**: starts with Carter. Add anyone else tenants will talk to.
