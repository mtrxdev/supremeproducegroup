# Supreme Produce Group

Wholesale marketing site for a Davie, Florida family farm. Buyers inquire. The site does not sell online.

There is no cart, no account, and no price list. Crop names in `lib/site.ts` are the public rotation only.

## Pages

- `/` Home
- `/produce` Crops in rotation
- `/about` The farm
- `/contact` Inquiry form
- `/privacy` and `/terms` are drafts, and they are not indexed

`/api/inquiry` validates the form. Email delivery is not configured. The route logs a valid inquiry and says so in the response. See the production TODO in `app/api/inquiry/route.ts`.

## Develop

```bash
npm install
npm run dev
```

Use `npm run dev` while building. `npm run build` checks the production compile. Do not deploy from a development machine unless you mean to ship.

```bash
npm test
npm run lint
npm run typecheck
npm run build
```

Node 22 or newer. Copy `.env.example` if you need to override the public site origin.

## Later

The domain `supremeproducegroup.com` is planned on Cloudflare DNS with Vercel hosting. Do not change DNS or the Vercel project until that is requested.

After this CI workflow is green, protect `main` so pulls cannot land without it.
