# MK REALTORS Invoice Generator

A private, mobile-first invoice tool that generates a vector A4 first page and appends the original supporting-document pages 2–4 without changing them.

## Run locally

1. Install Node.js 20 or newer.
2. Run `npm install`.
3. Copy `.env.example` to `.env.local` and set a strong `AUTH_SECRET`. Set `INVOICE_PASSWORD` to the private access password.
4. Run `npm run dev`, then open `http://localhost:3000`.

## Sensitive source file

`private/source-invoice.pdf` is deliberately outside `public/`. It is read only in the server-side invoice route and is bundled for that Vercel function by `vercel.json`. Do not move it into `public/`.

## PDF flow

The server validates the authenticated request, draws a new A4 Page 1 with PDF vector text using `pdf-lib`, then directly copies source PDF pages 2–4 into the final download. Incentives use `Math.trunc`, matching the supplied source's integer behavior.

## Deploy to Vercel

Import this repository into Vercel and configure these encrypted environment variables in Project Settings:

- `INVOICE_PASSWORD`
- `AUTH_SECRET` (a long random value)

Deploy normally. `vercel.json` ensures the private source PDF is available at runtime. The app uses only Node.js server routes; no PDF data or password is shipped to the browser bundle.
