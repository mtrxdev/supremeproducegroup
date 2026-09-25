# Contributing

This is a small private team repo. The goal is that **anyone with access can see what is happening** without asking in chat.

## Before you start

1. Watch the repository (GitHub → Watch) so you get notifications for Issues, PRs, and Actions.
2. Skim open [Issues](../../issues) and [Pull requests](../../pulls) so you do not duplicate work.
3. Prefer linking an Issue from your PR (`Fixes #123` / `Refs #123`).

## Branching

- Default branch: `main`.
- Create a topic branch from the latest `main`:
  - `feat/…` features
  - `fix/…` bugs
  - `chore/…` tooling, docs, CI
- Never force-push to `main`. Force-push on your own topic branch only if the team agrees.

## Pull requests

1. Open a **draft** PR early for visibility.
2. Use the PR template (What / Why / How tested / Issues).
3. Mark **Ready for review** when you want formal review.
4. Address review comments on the same PR; keep discussion on the PR thread.
5. Merge only after approval (and required status checks once CI is configured).

## Issues vs Discussions

- **Issues** — actionable work (bug, feature, chore). Assign someone when known.
- **Discussions** — optional later for open-ended Q&A / announcements. Do not use Discussions for tasks that need a done state.

## Code style / app conventions

Follow `AGENTS.md` and `.cursor/rules` when they exist in the tree. Do not reinvent pricing, cart, or accounts — this site is **inquiry-only**.

## Secrets

Never commit tokens, `.env` files with secrets, or Vercel/Cloudflare credentials. Use GitHub Actions secrets / Vercel env vars for non-local config.
