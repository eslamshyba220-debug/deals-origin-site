# Deals Origin website

The public bilingual website for Deals Origin, an Alexandria-based marketing and web development agency.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out the Next.js deployment documentation for more details.

## Environment variables

The Request a Quote forms (English and Arabic) post to `/api/quote`, which validates the request on the server and emails it through [Resend](https://resend.com). Set these in Vercel for Preview and Production:

| Variable | Required | Value |
| --- | --- | --- |
| `RESEND_API_KEY` | Yes | A Resend API key with sending access. |
| `QUOTE_FROM_EMAIL` | Yes | Sender on a domain verified in Resend, e.g. `Deals Origin Website <quotes@dealsorigin.com>`. |
| `QUOTE_TO_EMAIL` | No | Inbox that receives enquiries. Defaults to `info@dealsorigin.com`. Point Preview at a test inbox. |

Without the two required variables the form shows an error and suggests WhatsApp or email; it never reports success unless Resend accepts the message.

## Release dependencies

- **Our Print Work gallery** (`/services/printing-production`): add approved photos of finished print jobs to `public/services/printing-production/` and list them in `content/print-work.ts`. The section stays hidden until the list has entries.
- **Cleaning Business Profit Tracker**: the final workbook is not in the repository. Its preview screenshots, contents, intended buyer, deliverables, and software requirements must be checked against the actual file before they are published.
- Shop checkout and digital delivery are intentionally disabled pending a confirmed payment provider and tested digital delivery.
- **Tips & Tricks**: articles in `content/articles.ts` with `approved: false` appear only on preview and local builds. Set `approved: true` after editorial sign-off to publish them.
