# Dez & Duncan

Website for Dez & Duncan, a creative studio making AI-powered images, ads and short videos, finished by human taste, for small businesses.

Built with Next.js and Tailwind CSS. Deployed on Vercel.

## Making common changes

Nearly everything you'll want to change lives in **`content/site.ts`**:

- **Copy** for services and the How It Works steps.
- **Selected Work gallery.** Upload an image or `.mp4` video to `public/work/`, then set that item's `src` (for example `"/work/bakery-loaf.jpg"`), plus `title`, `client` and `alt`. Items without a `src` show as labeled placeholders. `size` sets the shape: `wide` (4:3), `tall` (4:5) or `square` (1:1).
- **Social links.** Add a URL to Instagram, Facebook or TikTok and the link appears in the footer. Empty entries stay hidden.

You can edit this file on github.com in Safari: open it, tap the pencil, make your change, and commit. Vercel rebuilds the site automatically.

Hero, About and form copy live in `components/Hero.tsx`, `components/About.tsx` and `components/Samples.tsx`.

## Assets

`public/assets/`:

| File | What it is |
| --- | --- |
| `logo.jpg` | Original logo |
| `logo.png` | Logo on a transparent background, chocolate |
| `logo-cream.png` | Logo on a transparent background, cream, for dark backgrounds |
| `mark.png` | The two dogs without the wordmark |
| `dez-duncan-porch.jpg` | Duncan (left) and Dez on the back steps |
| `dez-duncan-rug.jpg` | Both dogs on the rug (not used on the site yet) |

Photos are resized for the web and have their location data removed.

The favicon, app icon and social share image are in `app/` (`icon.png`, `apple-icon.png`, `favicon.ico`, `opengraph-image.png`).

## Sample request form

The form emails each submission to `dezandduncan@gmail.com` through [Resend](https://resend.com). Replies go straight to the person who filled it out.

Setup, one time:

1. Sign up at resend.com **using dezandduncan@gmail.com**. Until you verify a domain of your own, Resend can only deliver to the address you signed up with.
2. In Resend, go to **API Keys → Create API key**. Use "Sending access" and copy the key.
3. In Vercel, open the project, go to **Settings → Environment Variables**, and add `RESEND_API_KEY` with that key for Production and Preview.
4. Redeploy: **Deployments**, tap **⋯** on the latest one, then **Redeploy**.

Optional variables, listed in `.env.example`:

- `CONTACT_TO_EMAIL`: send submissions somewhere else.
- `CONTACT_FROM_EMAIL`: once you own a domain and verify it in Resend, set it to something like `Dez & Duncan <hello@yourdomain.com>`.
- `NEXT_PUBLIC_SITE_URL`: your live domain, used for search engines and share links.

## Local development

```bash
npm install
npm run dev
```
