# Home

Home tells a wholesale buyer that Supreme Produce Group grows, packs, and delivers Caribbean and specialty produce from Davie by inquiry only, then points them at the rotation or the inquiry form.

## Sub-features

- `home-hero` shows the packing-desk pitch and the two primary actions.
- `home-do` lists Grow, Pack, and Deliver as dock rows.
- `home-packing` teases Priority-1 crops without prices.
- `home-after` lists the steps after an inquiry.

## How to get to it (user POV)

- Open `/`.
- Choose the header brand `Supreme Produce Group`.
- Choose `Home` in the primary nav.
- Choose `Back to the farm` from the not-found page.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.
- Start at `$SPG_VERIFY_BASE_URL/`.

- **Open home.** Go to `/`. The heading is `Grow. Pack. Deliver. Then answer the inquiry.`
- **Inquiry action.** Choose `Start an inquiry`. The location becomes `/contact` and the heading is `Start an inquiry`.
- **Return home.** Choose the header brand `Supreme Produce Group`. The location is `/`.
- **Rotation action.** Choose `See the rotation`. The location becomes `/produce` and the heading is `What is in the rotation`.
- **Dock rows.** Return to `/`. The region heading `What we do` is followed by `Grow`, `Pack`, and `Deliver`.
- **Packing bins.** The region heading `What is packing` lists `Callaloo`, `Bonnet`, `Cassava`, and `Calabaza`. No price or SKU appears.
- **Counties.** The After you send clipboard names `Broward`, `Miami-Dade`, and `Palm Beach`.
- **Proof.** Capture `$SPG_VERIFY_BASE_URL/` with the hero and the packing-line photo well visible. Write `evidence/home/hero.png` and note the two action names in `evidence/home/notes.txt`.

## Gotchas

- Compact crop bins go to Priority-1 crop pages. Landing on Produce is not proof of Home.
- The packing copy says seasons are typical, not live inventory. Do not treat the bins as stock.
- Mobile nav is behind `Menu`. The brand link is still the home entry.
