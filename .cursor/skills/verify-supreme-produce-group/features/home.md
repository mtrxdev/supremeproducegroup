# Home

Home tells a wholesale buyer that Supreme Produce Group sells Caribbean and specialty produce from Davie by inquiry only, then points them at the crop list or the inquiry form.

## Sub-features

- `home-hero` shows the farm pitch and the two primary actions.
- `home-desk` shows the quote desk with phone and email.
- `home-rotation` lists the public crop groups without prices.
- `home-area` lists Miami-Dade, Broward, and Palm Beach.

## How to get to it (user POV)

- Open `/`.
- Choose the header brand `Supreme Produce Group`.
- Choose `Back to the farm` from the not-found page.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.
- Start at `$SPG_VERIFY_BASE_URL/`.

- **Open home.** Go to `/`. The heading is `Caribbean and specialty produce, sold wholesale from the farm.`
- **Inquiry action.** Choose `Start an inquiry`. The location becomes `/contact` and the heading is `Talk to a person`.
- **Return home.** Choose the header brand `Supreme Produce Group`. The location is `/`.
- **Crops action.** Choose `See the crops`. The location becomes `/produce` and the heading is `What is in the rotation`.
- **Quote desk.** Return to `/`. The aside heading is `A person quotes for your volume`. The desk shows `(754) 214-6176` and `sales@supremeproducegroup.com`.
- **Rotation list.** The region heading `In the rotation` lists `Leafy and Caribbean greens`, `Brassicas`, `Roots and tubers`, `Peppers and pods`, `Squash and corn`, and `Tropical fruit`. No price or SKU appears.
- **Counties.** The heading `Independents are welcome` is followed by `Miami-Dade`, `Broward`, and `Palm Beach`.
- **Proof.** Capture `$SPG_VERIFY_BASE_URL/` with the hero and the quote desk visible. Write `evidence/home/hero.png` and note the two action names in `evidence/home/notes.txt`.

## Gotchas

- Compact rotation links go to `/produce#<id>`. Landing on Produce is not proof of Home.
- The crop count text says the list is not live inventory. Do not treat the list as stock.
- Mobile nav is behind `Menu`. The brand link is still the home entry.
