# PossessionPay India

> Delayed possession has a price. Work out yours, payment by payment.

Free, on-device estimate of RERA Section 18 delay interest for homebuyers in India. Enter the promised possession date and each payment with its date, then compare staying in the project against withdrawing, including the rent and pre-EMI cost of waiting.

🚀 **Live Interactive Demo:** [Launch App](https://possessionpay.productbyronee.me)  
🌐 **Full Executive Portfolio:** [productbyronee.me](https://productbyronee.me)

![PossessionPay India home screen, Builder late, The delay has a price, with the residential tower illustration](docs/preview-desktop.jpg)

![Phone preview](docs/preview-phone.jpg)

## Who it is for

Homebuyers in India whose builder is late, deciding whether to stay or withdraw.

## What it does

- Stay route, delay interest counted payment by payment, a tranche paid after the promised date only from its payment date.
- Withdraw route, refund of amounts paid plus interest estimated from each payment date.
- State rate presets and editable MCLR, SBI highest MCLR plus 2 percent in most states covered, plus 1 percent in Uttar Pradesh.
- Carrying cost of waiting, rent plus pre-EMI, and the net position if you stay.
- Plain first letter to the builder, generated from your numbers, edit before sending.

## What to try first

1. Enter the promised possession date, including any grace period in your agreement.
2. Add each payment with its date, or try the sample data first.
3. Compare stay against withdraw, then check the rate, form and fee on your state RERA portal.

## Status

Free, no payments, no uploads, input stays on your device. General information only, not legal advice. Verify the current MCLR, state spread, form and fee on your state RERA portal, and take a lawyer for large or contested claims.

## Run locally

```bash
npm start
# open http://localhost:4173
npm test
```

## Tech stack

HTML, CSS and JavaScript, no build step, no dependencies. English with Hindi switcher, dark and light themes.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md) first, keep changes focused, and describe how you tested them. Never commit secrets, API keys or personal information.

## Licence

MIT, see [LICENSE](LICENSE).
