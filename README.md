# Supreme Produce Group

Wholesale produce marketing site (**inquiry-only**). No cart, accounts, or live prices.

Private greenfield app for [supremeproducegroup.com](https://supremeproducegroup.com) (domain cutover later). Stack target: **Next.js App Router** on Vercel; DNS on Cloudflare.

## What’s in this repo

| Path | Purpose |
|------|---------|
| App source (when present) | Marketing pages + inquiry API |
| `.agents/skills/` | Agent design/UX skills for Cursor Cloud Agents |
| `.github/` | PR template and (later) Actions workflows |

Legacy site history lives in [`mtrxdev/supremeproducegroup-legacy`](https://github.com/mtrxdev/supremeproducegroup-legacy). Do **not** copy that stack into this repo.

## How we work (so everyone can see what’s happening)

1. **Issues** — planned work (bugs, features, chores). Prefer Issues over chat for anything actionable.
2. **Branches** — cut a topic branch from `main` (`feat/…`, `fix/…`, `chore/…`). Do not push straight to `main`.
3. **Pull requests** — open a **draft** PR early so others can follow; mark **Ready for review** when you want review. Conversation / Checks / Files on the PR are the source of truth for the change.
4. **Merge** — only via PR into `main` after review (and green CI once checks exist).
5. **Watch** this repository (or subscribe to Issues/PRs) to get notified of activity.

## Local development

Once the Next.js app is on `main`:

```bash
npm install
npm run dev
```

Open the URL printed by the dev server (usually `http://localhost:3000`). Exact scripts live in `package.json` after the first scaffold lands.

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## Deploy / domain

- Hosting: Vercel (connect this repo — not the legacy rename).
- DNS: Cloudflare for `supremeproducegroup.com` (only after production is green).
- Do not change DNS or Vercel project settings from agent runs unless an owner explicitly asks.

## Maintainers

Owner: `@mtrxdev`. Add collaborators under Settings → Collaborators when hiring.
