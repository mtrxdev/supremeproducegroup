# Supreme Produce Group verification map

This directory is the maintained source for verifying buyer-facing behavior. Read this index before driving the site, then use the matching feature file as the recipe.

## Baseline preconditions

- Launch from the repo with `scripts/launch.sh`. Default URL is `http://127.0.0.1:3017`.
- Run `scripts/doctor.sh` and require HTTP 200 on `/contact` plus the recorded PID when `SPG_VERIFY_STATE` is set.
- Never drive an instance this run did not start.
- Never drive `https://supremeproducegroup.com`. That host is the live legacy Vercel app.
- Crop names come from `lib/site.ts`. Do not invent crops, SKUs, or prices.
- Email delivery is not configured. A valid inquiry is validated and logged only.

## Driving conventions

- Start every recipe from the launched home page unless the feature file says otherwise.
- Prefer ARIA roles and accessible names over CSS selectors or DOM position.
- Treat every command as literal. Keep quoted names and routes unchanged.
- Use a real browser for pages and the form. Use `curl` only where a feature file names `/api/inquiry`.
- Restore nothing after a mutation. The form does not persist buyer data in a database.
- Keep proof artifacts. Cleanup stops the process group this run started.

## Proof and skip reporting

- Capture the user action and the resulting state, not only the final screen.
- Page proof includes the visible heading and a screenshot with the brand `Supreme Produce Group` in the header.
- Inquiry proof includes empty-submit field errors and a valid-submit heading that is not `Inquiry accepted`.
- API proof includes the JSON `delivery` field.
- Record the feature ID and entry point used with every artifact.
- Report an unreachable path with the attempted command and the unmet precondition.
- Do not report a skipped entry point as verified through a different path.

## Feature entry contract

Each feature file starts with an H1 title and one paragraph describing the user-visible behavior. It then uses exactly four H2 sections in this order.

1. `Sub-features` lists short IDs with one line for each behavior.
2. `How to get to it (user POV)` lists every user entry point.
3. `Driving it with the browser` starts with `Preconditions:` and uses labeled bullets that pair each user action with an exact command and observable result.
4. `Gotchas` lists traps that can waste or invalidate a verification run.

Keep implementation details out of the map. Name only user paths, stable handles, required state, commands, and observable proof.

## Features

- [Home](./home.md) covers the packing-desk hero, Grow/Pack/Deliver dock rows, and Priority-1 bins.
- [Produce](./produce.md) covers the public crop rotation with no prices.
- [Crop pages](./crop-pages.md) covers the four Priority-1 wholesale crop detail routes.
- [About](./about.md) covers the farm copy and the packing address.
- [Contact](./contact.md) covers phone, email, and the inquiry page frame.
- [Inquiry](./inquiry.md) covers form validation, honeypot, and `not_configured` delivery.
