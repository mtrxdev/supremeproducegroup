# Contact

Contact gives a buyer the farm phone, the sales email, the packing address, and the wholesale inquiry form. Call and email reach the farm. The form does not.

## Sub-features

- `contact-lede` says the form does not email anyone until delivery is connected.
- `contact-direct` shows phone and email.
- `contact-address` shows the packing address.
- `contact-form-frame` shows the inquiry form.

## How to get to it (user POV)

- Open `/contact`.
- Choose `Contact` in the primary nav.
- Choose `Start an inquiry` from Home or About.
- Choose `Ask what is packing` from Produce.

## Driving it with the browser

Preconditions:

- Doctor is green at `$SPG_VERIFY_BASE_URL`.

- **Nav entry.** Choose `Contact`. The location is `/contact` and the heading is `Start an inquiry`.
- **Honesty banner.** The banner says the form does not email anyone until delivery is connected.
- **Direct lines.** The page shows `(754) 214-6176` and `sales@supremeproducegroup.com` as links.
- **Form frame.** The form is followed by the button `Start an inquiry`. There is no mock-state toggle.
- **Address.** The desk clipboard shows `4089 SW 121st Terr`.
- **Proof.** Capture the honesty banner and the form. Write `evidence/contact/desk.png` and quote the banner in `evidence/contact/lede.txt`.

## Gotchas

- Submitting the form is the Inquiry feature, not a Contact pass.
- Phone and email on the desk clipboard are the live farm path. Do not treat a form log line as a delivered message.
- Doctor already GETs `/contact`. That is a liveness check, not this feature's proof.
