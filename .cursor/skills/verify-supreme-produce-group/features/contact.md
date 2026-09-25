# Contact

Contact gives a buyer the farm phone, the sales email, the packing address, and the wholesale inquiry form. Call and email reach the farm. The form does not.

## Sub-features

- `contact-lede` says the form stores an inquiry and does not email anyone yet.
- `contact-direct` shows phone and email.
- `contact-address` shows the packing address and the three-county delivery conversation.
- `contact-form-frame` shows the `Wholesale inquiry` heading and the form.

## How to get to it (user POV)

- Open `/contact`.
- Choose `Contact` in the primary nav.
- Choose `Start an inquiry` from Home or About.
- Choose `Ask what is packing` from Produce.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.

- **Nav entry.** Choose `Contact`. The location is `/contact` and the heading is `Talk to a person`.
- **Lede.** The lede says the form checks the inquiry and stores it on the server. It does not say the form reaches the same desk as a call or email.
- **Direct lines.** The page shows `(754) 214-6176` and `sales@supremeproducegroup.com` as links.
- **Form frame.** The heading `Wholesale inquiry` is followed by the form and the button `Send inquiry`.
- **Address.** The aside heading `Packing address` shows `4089 SW 121st Terr, Davie, FL 33330`.
- **Proof.** Capture the lede and the form heading. Write `evidence/contact/desk.png` and quote the lede in `evidence/contact/lede.txt`.

## Gotchas

- Submitting the form is the Inquiry feature, not a Contact pass.
- Phone and email in the header-adjacent list are the live farm path. Do not treat a form log line as a delivered message.
- Doctor already GETs `/contact`. That is a liveness check, not this feature's proof.
