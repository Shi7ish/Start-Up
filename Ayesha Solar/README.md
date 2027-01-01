# Ayesha Solar | Residential Rooftop Solar & Electrical Engineering

    npm install
    npm run dev        # local preview
    npm run build      # production files in dist/ (deploy to Vercel, Netlify, etc.)

## Rebrand
Edit `src/config/companyConfig.ts`. Calculator prices and tariffs are in
`src/config/calculatorConfig.ts`.

## Before going live
- Replace the placeholder phone, WhatsApp, email and address.
- Use only a real rating, empanelment status and warranty terms.
- Replace sample projects with real ones, then set `showSampleLabel: false`.
- Check the calculator's prices and tariffs, and the current subsidy rules.
- Solution cards (with typical payback text) are in `src/components/Solutions.tsx`.
- Update `projects`, `serviceAreas` and `discomName` for the installer’s service region.

## Leads
The site has no backend. The survey form opens WhatsApp with the details filled in,
and the lead reaches you only when the visitor presses send.
