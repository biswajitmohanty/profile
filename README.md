# Biswajit Mohanty: portfolio

A one-page portfolio built with Next.js 15, TypeScript and Tailwind CSS.

The page draws time to scale three times: a release cycle in days, an instant payment in seconds, and a career in years.

## Run it

```bash
npm install
npm run dev     # http://localhost:3000
npm run build
npm run lint
```

## Edit it

| To change | Edit |
|---|---|
| Links, jobs, education, skills, services | `data/portfolio.ts` |
| Headline and the three case studies | `app/page.tsx` |
| Colours | the variables at the top of `app/globals.css` |
| Resume download | replace `public/Biswajit-Mohanty-resume.pdf` |
| Link preview image | `app/opengraph-image.tsx` |

The career bar is drawn from the job dates in `data/portfolio.ts`. The length of the current job updates on each deploy.

## Environment variables

Copy `.env.example` to `.env.local`, and set the same values in Vercel. All are optional.

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your domain, used for link previews. On Vercel it falls back to the production URL. |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID. Without it, nothing is tracked. |
| `GMAIL_USER`, `GMAIL_APP_PASSWORD` | Used by the contact form to send to Gmail. |

## Hidden for now

- **Contact form:** set `showContactForm` to `true` in `data/portfolio.ts`. Until then `/api/contact` returns 404. Add a rate limit in the Vercel Firewall before turning it on.
- **Blog:** the text is in `data/hidden.ts`.

## License

MIT
