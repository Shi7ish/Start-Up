# Batti - The Interior Designing and Rendering Studio website (MERN)

React + Tailwind frontend, Express + MongoDB backend.

## Run locally
Needs Node 20 or newer, and MongoDB (local, or a free Atlas cluster).

    npm run setup
    cp server/.env.example server/.env     # set MONGODB_URI and ADMIN_KEY
    npm run seed                           # loads the six sample projects
    npm run dev                            # site: http://localhost:5173

On Windows Command Prompt use `copy server\.env.example server\.env`.

## Customise
- Business details, stats, testimonials: `client/src/config.js`
- Projects: `client/src/data/projects.js`, then `npm run seed` (this replaces all projects)
- Photos: put files in `client/public/images/`, use paths like `/images/kitchen.jpg`

## API
| Method | Route | Purpose |
|---|---|---|
| GET | /api/projects | Portfolio list |
| POST | /api/enquiries | Save a quote request (5 per 15 minutes per IP) |
| GET | /api/enquiries | Latest 200 enquiries, needs header `x-admin-key` |

Read enquiries:

    curl -H "x-admin-key: YOUR_KEY" http://localhost:5000/api/enquiries

## Deploy (one service)
    npm run setup && npm run build
    npm start

Set MONGODB_URI, ADMIN_KEY and TRUST_PROXY=1 on the host.
