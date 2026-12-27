# Poroson Retail POS, Netlify version

Your shop app, with a separate account for every shop and an admin panel at /admin.
Pages are in `public/`, the server is `netlify/functions/api.mjs`, data is stored in Netlify Blobs.

## Settings to add in Netlify (Environment variables)
SUPERADMIN_EMAIL, SUPERADMIN_PASSWORD (10 or more characters), PAY_TO. Redeploy after adding or changing them.

## Test on your computer (optional)
    npm install
    npm test

## Good to know
- Netlify's free plan has a monthly credit limit. If it runs out, the site is paused until the next month.
- Use one billing device per shop. Changes from another device appear within about a minute, or when the app is reopened.
- Inside one shop, PIN roles are checked on the screen, as in the original app. Keep the account email and password with the owner.
- One shop's data can be about 3 MB compressed. Product photos and years of sales use this up.
- There is no automatic backup here. Each owner should use Settings, Download backup, every week or more often.
