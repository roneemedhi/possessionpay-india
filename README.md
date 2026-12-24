# PossessionPay India

Free, private, on-device estimate of RERA Section 18 delay interest for homebuyers in India. Enter the promised possession date and each payment with its date, see delay interest if you stay in the project versus refund with interest if you withdraw, the rent plus pre-EMI cost of waiting, and generate a plain first letter to the builder.

🚀 **Live Interactive Demo:** [Launch App](https://possessionpay.productbyronee.me/)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

## What it checks

- Stay route: interest for every month of delay under the Section 18(1) proviso, counted payment by payment, a tranche paid after the promised date only from its payment date.
- Withdraw route: refund of amounts paid plus interest estimated from each payment date to the refund date entered.
- State rate presets: SBI highest MCLR plus 2 percent for Karnataka, Maharashtra, Haryana and Delhi, plus 1 percent for Uttar Pradesh, editable MCLR, typical complaint filing fee by state.
- Carrying cost of waiting: rent plus pre-EMI interest over the delay, and the net position if you stay.

General information only, not legal advice. Verify the current MCLR, state spread, form and fee on your state RERA portal.

## Run locally

```bash
npm start
# open http://localhost:4173
npm test
```

No build step, no dependencies, no payments, no uploads. Input stays in browser local storage on the user's device. English by default with a Hindi language switcher, dark and light themes, responsive phone, tablet and desktop layouts, reduced-motion support, and an original draggable 3D residential tower whose floors light up with the delay.

Admin: includes https://auth.productbyronee.me/admin-check.js, owner admin account with full access and no payments, password only in Secure Vault and server-side salted hash, never in this repo.

## Sources for the rules

- RERA Act Section 18, Karnataka RERA authority text
- Karnataka RERA Rules 2017, rule 16, SBI highest MCLR plus 2 percent
- State complaint fees and UP plus 1 percent practice, checked December 2026, verify before filing

## Licence

MIT
