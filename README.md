# Exim World Logistics Services

Two-page React site for the brochure's company and logistics services. The quote form sends inquiries through the small Express API and SMTP; it does not store submissions.

## Run locally

Use Node.js 20 or newer. On Windows PowerShell, run:

```powershell
npm.cmd ci
Copy-Item .env.example .env
npm.cmd run dev
```

Open [http://localhost:5173](http://localhost:5173). The development proxy uses the API's `PORT` setting, which defaults to 3000. Set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, and `SMTP_PASSWORD` in `.env` to enable quote delivery. Until configured, the form offers a prefilled email fallback to Exim World.

## Production

Run `npm run build`, then configure the SMTP environment variables on the host and run `npm start`. The Express server serves the built site and handles `/api/quote`.

The brochure PDF is the source for company details, service descriptions, and port coverage. The site makes no customer, rate, or performance claims beyond it.
