# beauty

A shop-my-style site: curated looks, every piece linked. Affiliate items link
out to whoever sells them; her own products check out through Stripe.

## Run it

```bash
npm install
npm run dev
```

## Where the content lives

Nothing person-specific is hard-coded in components.

| File | Holds |
| --- | --- |
| `src/content/site.ts` | Name, bio, socials, nav, hero and contact copy |
| `src/content/shop.ts` | Looks and the items inside them |

Both files are full of `TODO` markers. Search for them:

```bash
grep -rn TODO src/content
```

## The two kinds of item

`src/content/shop.ts` defines every item as one of two shapes, and the
difference decides what the button does:

- **`kind: "affiliate"`** — someone else's product. Renders a "Shop" link that
  opens their site. We never handle money. Set `commissioned: true` on links
  that earn a cut; that drives the `ad` badge.
- **`kind: "direct"`** — her own product. Renders a "Buy" button that opens
  Stripe Checkout. Appears automatically on `/shop` once `amount` is above zero.

A single look can mix both.

## Payments

Copy the env template and add a key:

```bash
cp .env.example .env.local
```

Get a test key from <https://dashboard.stripe.com/apikeys> (starts `sk_test_`).
`.env*` is gitignored.

Until a key is set, `/shop` shows a notice and Buy buttons return a readable
error instead of failing silently. Nothing else on the site is affected.

Prices are read server-side from `shop.ts` by item id. The browser only ever
sends an id, so a tampered request cannot change what something costs. Set
`stripePriceId` to bind an item to a real Stripe Price; leave it `null` to
build the line item inline from `amount`.

### Before taking real money

- [ ] Swap the test key for a live one
- [ ] Set `NEXT_PUBLIC_SITE_URL` so Stripe redirects land on the real domain
- [ ] Add a webhook on `checkout.session.completed` to fulfil orders — the
      success page is a redirect, not proof of payment, and a customer who
      closes the tab never sees it
- [ ] Add refund, shipping, and privacy terms

## Affiliate disclosure

`AFFILIATE_DISCLOSURE` in `shop.ts` renders next to every set of affiliate
links. The FTC requires this be clear and near the links — don't move it to the
footer or delete it without equivalent replacement.

## Images

Drop files in `public/` and set `image` on a look or item. `Frame` shows a
gradient placeholder at the right aspect ratio until then, so adding real
photos never shifts the layout.
