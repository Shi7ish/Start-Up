# Jambure Dental Clinic website

React + Tailwind (client) and Express on Node + MongoDB (server). Needs Node 20.19 or newer, and MongoDB
(installed locally, or a free MongoDB Atlas cluster).

## Run it

    npm install
    cp server/.env.example server/.env     # Windows: copy server\.env.example server\.env
    npm run dev

Before `npm run dev`, set `MONGODB_URI` in `server/.env`. For Atlas, create a cluster,
add a database user, allow your server's IP under Network Access, and copy the connection string.

Open http://localhost:5173

## Go live

    npm run build
    npm start

Express then serves the built site and the API on http://localhost:5000

## Edit the content

Everything is in `client/src/content.js`. The page title is in `client/index.html`.

## Appointment requests

Saved in the MongoDB `appointments` collection. To read them, set `ADMIN_KEY` in `server/.env`, then:

    curl -H "x-admin-key: YOUR_KEY" http://localhost:5000/api/appointments

No one is notified of new requests, so staff must check them.

## Before publishing

- Keep the MongoDB connection string private and set up database backups.
- Use HTTPS, since the form collects patient details.
- Replace the sample reviews and confirm the clinic's claims.
