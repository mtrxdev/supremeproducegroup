---
name: verify-supreme-produce-group
description: Drive the Supreme Produce Group wholesale marketing site in a browser the way a buyer would. Use when proving Home, Produce, About, Contact, or inquiry behavior, or when a change needs a user-path check.
---

# Verify Supreme Produce Group

Inquiry-only Next.js marketing site. Buyers read crops and send a wholesale inquiry. There is no cart, account, checkout, or price.

Read `features/README.md` before you drive. Prove the feature you touched. A pass on one entry point does not cover the others listed in that map.

Do not start a second copy on a port that already answers. Do not drive `supremeproducegroup.com`. That host is the live legacy Vercel app.

## Launch

From the repo root, after `npm install`:

```bash
chmod +x .cursor/skills/verify-supreme-produce-group/scripts/*.sh
. .cursor/skills/verify-supreme-produce-group/scripts/launch.sh
```

`launch.sh` starts `npm run dev -- --hostname 127.0.0.1 --port "$SPG_VERIFY_PORT"` in the background. Default port is `3017`. The instance is ready when `GET $SPG_VERIFY_BASE_URL/contact` returns HTTP 200.

The script prints and exports:

- `SPG_VERIFY_BASE_URL` such as `http://127.0.0.1:3017`
- `SPG_VERIFY_STATE` a scratch directory with `next.pid` and `next.log`

If the port already answers, launch exits `2` and starts nothing. Pick another `SPG_VERIFY_PORT` or stop the instance you own.

Teardown is `scripts/cleanup.sh`. It kills the process group recorded in `$SPG_VERIFY_STATE/next.pid`.

## Doctor

Read-only. Run this first when anything looks off:

```bash
.cursor/skills/verify-supreme-produce-group/scripts/doctor.sh
```

Doctor needs `SPG_VERIFY_BASE_URL`. If `SPG_VERIFY_STATE` is set, it also checks that the recorded PID is alive. Pass means:

- `GET $SPG_VERIFY_BASE_URL/contact` is HTTP 200
- The HTML contains `Start an inquiry` and `This form does not email anyone until delivery is connected`
- The recorded Next PID is alive when a state directory was provided

Fail means stop. Do not drive a foreign or dead instance.

## Drive

There is no Playwright suite. Drive the running site with a real browser (Chrome DevTools Protocol or computer-use) and with `curl` for `/api/inquiry`.

Stable handles from this repo:

- Header brand link `Supreme Produce Group` goes to `/`
- Primary nav `aria-label="Primary"` with links `Home`, `Produce`, `About`, `Contact`
- Mobile only: button `Menu` / `Close`
- Skip link `Skip to content` targets `#content`
- Home heading `Grow. Pack. Deliver. Then answer the inquiry.`
- Home buttons `Start an inquiry` (`/contact`) and `See the rotation` (`/produce`)
- Home stamp `Wholesale only` and Grow / Pack / Deliver dock rows
- Produce heading `What is in the rotation`
- Produce crop sections `#leafy`, `#brassicas`, `#roots`, `#peppers`, `#squash`, `#fruit`
- Produce links `Callaloo`, `Scotch bonnet pepper`, `Cassava (yuca)`, and `Calabaza` go to `/produce/callaloo`, `/produce/scotch-bonnet-peppers`, `/produce/cassava-yuca`, and `/produce/calabaza`
- Crop page headings `Callaloo`, `Scotch bonnet pepper`, `Cassava (yuca)`, `Calabaza`
- Crop page sections `What we grow`, `Where it is grown`, `Typical season`, `Pack and grade`, `Delivery`, `Who can inquire`
- Crop page action `Start an inquiry` goes to `/contact`
- Crop page link `All crops in the rotation` goes to `/produce`
- About heading `Grow. Pack. Deliver.` and Seeking panel `LaBelle expansion`
- Contact heading `Start an inquiry`
- Inquiry fields by accessible name: `Name`, `Business`, `Email`, `Phone`, `Buyer type`, `Crops`, `Approximate volume`, `Delivery area`, `Message`
- Buyer type options: `Restaurant or kitchen`, `Distributor`, `Grocer or retailer`, `Other wholesale buyer`
- Submit button `Start an inquiry`
- After a valid post, heading `Inquiry not emailed`
- Hidden honeypot input `name="hpConfirm"` (label still says `Company website`)

Prefer roles and accessible names. Do not use tab order or coordinates.

Inquiry API from the same origin:

```bash
curl -sS -X POST "$SPG_VERIFY_BASE_URL/api/inquiry" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json" \
  -d '{"name":"Amina Cole","business":"Harbor Kitchen","email":"amina@harbor.example","phone":"(754) 555-0100","buyerType":"restaurant","crops":"Callaloo","volume":"10 cases","area":"Broward","message":"Dinner menu","hpConfirm":""}'
```

A valid post returns HTTP 200 with `"delivery":"not_configured"`. Email is not configured. Do not add a provider to make this pass.

## Evidence

Write proof under `.cursor/skills/verify-supreme-produce-group/evidence/<feature-id>/`. Cleanup must not delete that tree.

Proof standards:

- Exercise the buyer path. Do not call internal setters or invent a test-only route.
- Capture the action and the resulting state. A final screenshot alone is not enough.
- For inquiry, keep the empty-submit field errors and the valid-submit heading plus the JSON `delivery` value.
- `"Inquiry accepted"` on `not_configured` or honeypot `ignored` is a fail.
- Side effect for a valid inquiry is a server log line `inquiry.accepted` with `delivery":"not_configured"`. The buyer is not emailed.
- Do not treat `npm run typecheck` as a cold proof. Cold checks are `npm test`, `npm run lint`, and `npm run build`.

Name each artifact with the feature ID and the entry point.

## Cleanup

```bash
.cursor/skills/verify-supreme-produce-group/scripts/cleanup.sh
```

Kills the process group recorded by this run. Leaves `evidence/` in place. After cleanup, confirm the evidence directory still has the files you wrote.

## Helpers

All three scripts are executable. Invocation is above.

- `scripts/launch.sh` starts an isolated `next dev` and exports the URL.
- `scripts/doctor.sh` answers whether that instance is worth driving.
- `scripts/cleanup.sh` stops the process group this run started.
