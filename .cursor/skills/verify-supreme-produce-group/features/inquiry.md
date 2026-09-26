# Inquiry

Inquiry lets a wholesale buyer send crop, volume, and delivery notes. The server validates the payload and logs it. Email delivery is not configured, so the page must not say the inquiry was accepted.

## Sub-features

- `inquiry-empty` shows field errors on an empty submit.
- `inquiry-valid` posts a complete inquiry and reports `delivery` `not_configured`.
- `inquiry-heading` titles that result `Inquiry not emailed`.
- `inquiry-honeypot` ignores a filled `hpConfirm` field and still avoids an accepted heading.

## How to get to it (user POV)

- Open `/contact` and use the inquiry form.
- Reach `/contact` from Home, Produce, or About, then submit the form.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.
- Start at `$SPG_VERIFY_BASE_URL/contact`.
- Leave the hidden `hpConfirm` field empty unless a honeypot step says otherwise.

- **Empty submit.** Choose `Start an inquiry` with the form blank. An alert titled `Fix the highlighted fields.` appears. Required fields `Name`, `Business`, `Email`, `Buyer type`, and `Crops` show errors. No `Inquiry accepted` heading appears.
- **Valid submit.** Fill `Name` `Amina Cole`, `Business` `Harbor Kitchen`, `Email` `amina@harbor.example`, `Phone` `(754) 555-0100`, buyer type `Restaurant or kitchen`, `Crops` `Callaloo and scotch bonnet`, `Approximate volume` `10 cases a week`, `Delivery area` `Broward`, and `Message` `Standing order for the dinner menu.` Choose `Start an inquiry`.
- **Unsent heading.** The focused heading is `Inquiry not emailed`. The body says email delivery is not configured. The heading is not `Inquiry accepted`.
- **API delivery.** Repeat the same payload with `curl` as shown in the skill Drive section. HTTP 200 and `"delivery":"not_configured"`.
- **Honeypot.** POST the same JSON with `"hpConfirm":"https://spam.example"`. HTTP 200 and `"delivery":"ignored"`. If you fill that hidden field in the browser, the visible heading is still not `Inquiry accepted`.
- **Proof.** Keep a screenshot of the empty-submit errors at `evidence/inquiry/empty-errors.png` and the valid-submit heading at `evidence/inquiry/not-emailed.png`. Save the JSON bodies at `evidence/inquiry/not-configured.json` and `evidence/inquiry/ignored.json`.

## Gotchas

- Client validation runs first. An empty submit never hits `/api/inquiry`.
- Autofill must not use a field named `companyWebsite`. The honeypot name is `hpConfirm`.
- A 200 from `/api/inquiry` is not a delivered email. Assert `delivery` and the heading.
- Requests with a foreign `Origin` header are rejected. Browser posts from this origin succeed. `curl` without `Origin` is allowed.
- Do not wire email or add Convex to make this feature pass.
