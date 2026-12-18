# Money Plus Associates Website

## Local development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment variables

Copy `.env.example` to `.env.local` and set:

- `RESEND_API_KEY`: a Resend API key.
- `CONTACT_EMAIL` (optional): overrides the recipient configured in `src/config/site.ts`.
- `FROM_EMAIL`: a sender on a domain verified in Resend.

The contact endpoint does not return success unless Resend accepts the email.

## Production build

```bash
npm run lint
npx tsc --noEmit
npm run build
npm start
```

## Before launch

Replace placeholders in `src/config/site.ts` with verified:

- purchased production domain
- phone number
- email address
- business hours

Confirm the exact office address and lending/intermediary representations with the proprietor before publishing.

For Resend production delivery, verify the sending domain and configure SPF, DKIM and DMARC records in your DNS provider.

## Photography

The local demonstration photography is sourced from Unsplash: https://unsplash.com

Replace stock images with owner-approved office photography before final launch where available.
