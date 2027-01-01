# Shree Mauli Events Management and Decoration (MERN)

## Run locally (Node 20.19+ or 22.12+)
    npm run install:all
    cp server/.env.example server/.env    # add your MongoDB Atlas URI and admin key
    npm run dev:server                    # terminal 1
    npm run dev:client                    # terminal 2, http://localhost:5173

## Before launch
1. Replace the phone and WhatsApp number placeholders in `client/src/config/eventConfig.ts`.
2. Confirm opening hours, pricing, address, rating, and social links.
3. Put real photos in `client/public/gallery/` and update the paths in the same file.

## Deploy (one Node service, e.g. Render)
Build: `npm run build` · Start: `npm start` · Env: `MONGODB_URI`, `ADMIN_KEY`

## Read saved enquiries
    curl -H "x-admin-key: YOUR_KEY" https://your-site/api/enquiries

The database saves details even if the visitor never presses send in WhatsApp.
Add a short privacy notice near the form before going live.
