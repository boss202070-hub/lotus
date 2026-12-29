# Lotus Academy – Next.js (multi-page)

Next.js 15 (App Router) + TypeScript. Every menu item opens its own page.

## Pages (URL -> file)
| URL              | File                          |
|------------------|-------------------------------|
| /                | app/page.tsx                  |
| /about           | app/about/page.tsx            |
| /courses         | app/courses/page.tsx          |
| /why-choose-us   | app/why-choose-us/page.tsx    |
| /gallery         | app/gallery/page.tsx          |
| /contact         | app/contact/page.tsx          |

To add a new page: create `app/<name>/page.tsx` and add it to `NAV` in `lib/data.ts`.

## Run
    npm install
    npm run dev                    # http://localhost:3000
    npm run build && npm start     # production

## Where things are
- app/globals.css  – all styles and colours (CSS variables at the top)
- lib/data.ts      – menu, courses, FAQs, phone, address, gallery, testimonials, form key
- components/      – one file per section
- public/          – logo, director photo, hero photo, gallery photos

## Enquiry form -> your email
1. Get a free access key at https://web3forms.com (it is emailed to you).
2. Paste it in `lib/data.ts` (WEB3FORMS_KEY) or set the env var NEXT_PUBLIC_WEB3FORMS_KEY (see .env.example).
