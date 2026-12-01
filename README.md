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

## Cloudflare Pages quote delivery

The Git-connected Pages project runs `functions/api/quote.js` for form submissions. In Cloudflare Email Service, onboard `eximwl.com` for sending and verify `Eximworld@gmail.com` as a destination. In the Pages project's production variables, set `QUOTE_EMAIL_ACCOUNT_ID` to the Cloudflare account ID and `QUOTE_EMAIL_FROM` to an address on the onboarded domain such as `quotes@eximwl.com`. Add `QUOTE_EMAIL_API_TOKEN` as an encrypted secret using an account-scoped token with email sending permission, then redeploy. The form retains its email fallback if delivery is unavailable.
