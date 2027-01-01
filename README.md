# Sniky

A sneaker shop built with Next.js, Firebase and Stripe. Every pair has its own colour, which follows it from the front page to the bag.

[Live demo](https://next-js-e-website.vercel.app/)

- **Shop:** front page, catalogue with men and women filters, product page, bag, checkout.
- **Payment:** Stripe Checkout. The server works out the price again and reserves the stock of each size, then releases it if the session expires.
- **Back office:** products, orders and shipping labels, for admin accounts only.

## Run it

```bash
cd nextjs-e-website
cp .env.example .env.local
npm ci
npm run dev
```

Without the Stripe and Firebase keys, the shop opens but checkout stays switched off. With a Stripe test key, checkout shows the test card to use.

A pair can only be ordered once the stock of at least one size is set in the back office.

To stage a new pair (colour, word, cutout), add it to `src/config/looks.js` and put the cutout in `public/images/cutouts/`. Other pairs use a default colour.

## Tests

```bash
npm test
```
