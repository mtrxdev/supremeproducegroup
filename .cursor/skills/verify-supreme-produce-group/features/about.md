# About

About says the buyer talks to the farm in Davie and that the public crop list is a rotation, not a promise of what is in the shed.

## Sub-features

- `about-lede` states the wholesale path.
- `about-address` shows the packing address and that it is not a retail store.

## How to get to it (user POV)

- Open `/about`.
- Choose `About` in the primary nav.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.

- **Nav entry.** Choose `About`. The location is `/about` and the heading is `You talk to the farm`.
- **Inquiry action.** Choose `Start an inquiry`. The location becomes `/contact`.
- **Address.** Return to `/about`. The aside heading is `Packing address`. The link text is `4089 SW 121st Terr, Davie, FL 33330`.
- **Retail limit.** The aside says pickup is by arrangement and the address is not a retail store.
- **Proof.** Capture the heading and the packing address. Write `evidence/about/farm.png`.

## Gotchas

- About still says call, email, or send an inquiry. That is the farm path. It is not a claim that the form emails the desk. Contact and inquiry own that honesty.
- The maps link is a Google search URL, not a proof of delivery coverage.
