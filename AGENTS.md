<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Supreme Produce Group

Inquiry-only wholesale marketing site. No cart, accounts, checkout, or published prices.

- Crop copy lives in `lib/site.ts`. Do not invent crops, SKUs, pack weights, or prices.
- Crop detail pages in `lib/crops.ts` must stay inside those published facts. No invented packs, prices, or farm claims.
- Do not add Convex or another database unless asked.
- Marketing pages stay statically renderable. Do not call `Date.now()` in pages or the sitemap.
- Request interception belongs in root `proxy.ts`. Do not add `middleware.ts`.
- Inquiry email is not configured. Keep the production TODO in `app/api/inquiry/route.ts` until a provider is chosen.
- Do not change Cloudflare DNS or Vercel settings unless asked.

```bash
npm run dev
npm test
npm run lint
npm run typecheck
npm run build
```
