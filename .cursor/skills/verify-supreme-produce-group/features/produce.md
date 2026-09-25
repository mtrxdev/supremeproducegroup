# Produce

Produce shows the public crop rotation. It is not live inventory and it does not publish prices, SKUs, or pack weights.

## Sub-features

- `produce-lede` states that seasons are typical, not a weekly pack list.
- `produce-groups` shows each crop group with its crops.
- `produce-ask` points the buyer at an inquiry.

## How to get to it (user POV)

- Open `/produce`.
- Choose `Produce` in the primary nav.
- Choose `See the crops` on Home.
- Choose a rotation row on Home such as `Leafy and Caribbean greens`.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.

- **Nav entry.** Choose `Produce`. The location is `/produce` and the heading is `What is in the rotation`.
- **Leafy group.** Scroll to `#leafy`. The heading is `Leafy and Caribbean greens`. The crops include `Callaloo`, `Lalo`, and `Pak choi`.
- **Named crops.** The page also lists `Cabbage`, `Cassava (yuca)`, `Carrot`, `Beetroot`, `Scotch bonnet pepper`, `Okra`, `Calabaza`, `Sweet corn`, `Papaya`, `Banana`, and `Avocado`.
- **No prices.** No `$` amount and no SKU appear on the page.
- **Ask action.** Choose `Ask what is packing`. The location becomes `/contact`.
- **Proof.** Capture the leafy group and the crop list. Write `evidence/produce/rotation.png`. Confirm the notes file says no prices were visible.

## Gotchas

- Pak choi appears in leafy and brassicas. That is the published rotation, not a duplicate bug.
- Home compact rows deep-link into these section ids. Assert the section heading, not only the `/produce` path.
- Do not add a crop that is missing from `lib/site.ts` to make a list "complete".
