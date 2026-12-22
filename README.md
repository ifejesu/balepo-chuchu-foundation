# Balepo Chuchu Foundation

A three-page website: Home (`/`), About Us (`/about`), Get Involved & Contact (`/get-involved`).
React, TypeScript, Tailwind CSS and React Router, written out as plain HTML at build time.

## Run it

```bash
npm install
```

```bash
npm run dev
```

`npm run build` writes the finished site to `dist`. `npm run preview` serves that build.

## Before launch

1. **Connect the enquiry form.** Until this is done, the form tells people their message was not sent.
   Create a [Resend](https://resend.com) account, verify a sending domain, then set `RESEND_API_KEY`,
   `ENQUIRY_TO_EMAIL` and `ENQUIRY_FROM_EMAIL` in the hosting dashboard (see `.env.example`).
   To use another provider, change only `server/delivery.ts`.
2. **Set `SITE_URL`** if you are not on Vercel or Netlify, which supply it. Without it the build leaves
   out the sitemap, canonical links and absolute social image addresses.
3. **Approve the privacy notice** in `src/data/privacy.ts`. The wording is a draft.
4. **Add contact details** in `src/data/site.ts`. Empty values stay hidden.

## Change the content

| What | Where |
| --- | --- |
| Name, logo, mission, vision, founder, email, phone, social links, navigation | `src/data/site.ts` |
| Our story, five values, who we serve, objectives, accountability statement | `src/data/about.ts` |
| Five pillars | `src/data/pillars.ts` |
| Signature projects | `src/data/projects.ts` |
| Ways to get involved | `src/data/involvement.ts` |
| Form options | `src/data/enquiry.ts` |
| Page titles and descriptions | `src/data/seo.ts` |
| Photographs, alt text and crop position | `src/data/photos.ts` |
| Photograph sources and licence | `src/data/photo-credits.ts` |
| Colours and type sizes | top of `src/index.css` |

**Replace a photograph:** save the new file in `photos-src` under the same name (for example
`hero.jpg`), run `npm run photos`, then update its alt text and source.

**Replace the logo:** put the file in `public` and set `logo.src` in `src/data/site.ts`. Also replace
`favicon.svg`, `apple-touch-icon.png` and `social.jpg` in `public`.

**Add the founder's portrait and message:** fill in `founder.portrait` and `founder.message` in
`src/data/site.ts`. The founder section appears on the About page once
either one is added.

## Deploy

Import the repository into Vercel or Netlify. Both are configured (`vercel.json`, `netlify.toml`),
including the function that sends enquiries.

## Photographs

All are from Pexels and illustrative. Never caption them as beneficiaries, volunteers, staff or
people living with a mental health condition.
