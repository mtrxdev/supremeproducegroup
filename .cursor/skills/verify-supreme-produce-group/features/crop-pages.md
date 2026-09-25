# Crop pages

Crop pages answer a wholesale buyer’s crop-level questions from the published rotation. They are not live inventory and they do not publish prices, SKUs, or pack weights.

## Sub-features

- `crop-callaloo` names callaloo as Caribbean amaranth grown in Davie.
- `crop-scotch-bonnet` names Scotch bonnet pepper without a largest-grower claim.
- `crop-cassava` uses both cassava and yuca, never yucca.
- `crop-calabaza` uses the West Indian pumpkin alias.
- `crop-quote` sends every crop page to the inquiry form.

## How to get to it (user POV)

- Open `/produce/callaloo`, `/produce/scotch-bonnet-peppers`, `/produce/cassava-yuca`, or `/produce/calabaza`.
- From `/produce`, choose `Callaloo`, `Scotch bonnet pepper`, `Cassava (yuca)`, or `Calabaza`.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.

- **Callaloo.** Open `/produce/callaloo`. The heading is `Callaloo`. The page names `Caribbean amaranth`, `Davie`, typical season `Year-round`, and `Miami-Dade`, `Broward`, and `Palm Beach`.
- **Scotch bonnet.** Open `/produce/scotch-bonnet-peppers`. The heading is `Scotch bonnet pepper`. The typical season is `Warm season`. The page does not say `largest` or `#1`.
- **Cassava.** Open `/produce/cassava-yuca`. The heading is `Cassava (yuca)`. The page does not contain `yucca`.
- **Calabaza.** Open `/produce/calabaza`. The heading is `Calabaza`. The page names `West Indian pumpkin` and typical season `November–May`.
- **Shared answers.** Each page has sections `What we grow`, `Where it is grown`, `Typical season`, `Pack and grade`, `Delivery`, and `Who can inquire`. Pack copy says pack and grade are set when we quote. Delivery names the three counties. The page says there is no cart.
- **No invented offers.** No `$` amount and no SKU code appear. The packing address `4089 SW 121st Terr, Davie, FL 33330` is visible.
- **Inquiry action.** On `/produce/callaloo`, choose `Start an inquiry`. The location becomes `/contact`.
- **Register return.** Open `/produce/calabaza` and choose `All crops in the rotation`. The location is `/produce`.
- **Proof.** Capture one crop page with the heading and the quote aside visible. Write `evidence/crop-pages/callaloo.png`. Confirm the notes file says no prices were visible.

## Gotchas

- Crop pages describe the rotation. Do not treat typical season as this week’s pack list.
- Statewide expansion language is a plan from the live About copy. It is not proof of a LaBelle or Hendry farm.
- Avocado, papaya, okra, and pak choi do not have detail routes yet. A 404 there is expected.
