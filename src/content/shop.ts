/**
 * The shelf.
 *
 * Two kinds of item live here and the difference matters:
 *
 *   - `affiliate` — someone else's product. We link out; they take the money.
 *   - `direct`    — her own product. We take the money via Stripe Checkout.
 *
 * A single look can mix both, which is the point: shelf a thrifted flannel
 * next to something she actually sells.
 */

export type AffiliateItem = {
  kind: "affiliate";
  id: string;
  name: string;
  /** Where the item is from, shown as a small label. */
  brand: string;
  /** Display only — we never take payment for these. */
  price?: string;
  url: string;
  /** True when the link earns commission. Drives the disclosure badge. */
  commissioned?: boolean;
  image?: string;
  note?: string;
};

export type DirectItem = {
  kind: "direct";
  id: string;
  name: string;
  brand: string;
  /** Minor units, e.g. 6800 = $68.00. Display is derived, never hand-typed. */
  amount: number;
  currency: "usd";
  /**
   * Stripe Price ID (price_...). When set it is the source of truth for
   * amount/currency at checkout — `amount` above is display only.
   * Leave null to sell with inline price_data instead.
   */
  stripePriceId?: string | null;
  image?: string;
  note?: string;
  soldOut?: boolean;
};

export type Item = AffiliateItem | DirectItem;

export type Look = {
  slug: string;
  title: string;
  /** Short scene-setter — where/when this outfit was actually worn. */
  caption: string;
  /** TODO: real photo under /public. Falls back to a gradient Frame. */
  image?: string;
  tone: "coral" | "teal" | "butter";
  featured?: boolean;
  items: Item[];
};

export const looks: Look[] = [
  {
    slug: "friday-six-pm",
    title: "Friday, 6pm",
    caption: "TODO — one line on where this was worn and why it works.",
    tone: "coral",
    featured: true,
    items: [
      {
        kind: "affiliate",
        id: "flannel-pink-plaid",
        name: "Pink plaid flannel",
        brand: "TODO — brand",
        price: "$—",
        url: "https://example.com/TODO",
        commissioned: true,
      },
      {
        kind: "affiliate",
        id: "cap-trucker-yellow",
        name: "Yellow trucker cap",
        brand: "TODO — brand",
        price: "$—",
        url: "https://example.com/TODO",
        commissioned: true,
      },
      {
        kind: "direct",
        id: "style-guide",
        name: "TODO — her own product",
        brand: "By her",
        amount: 0,
        currency: "usd",
        stripePriceId: null,
        note: "Replace with a real product, or delete this item.",
      },
    ],
  },
  {
    slug: "look-two",
    title: "TODO — Look Two",
    caption: "TODO — caption.",
    tone: "teal",
    featured: true,
    items: [
      {
        kind: "affiliate",
        id: "item-2a",
        name: "TODO — item",
        brand: "TODO",
        price: "$—",
        url: "https://example.com/TODO",
        commissioned: true,
      },
    ],
  },
  {
    slug: "look-three",
    title: "TODO — Look Three",
    caption: "TODO — caption.",
    tone: "butter",
    featured: true,
    items: [
      {
        kind: "affiliate",
        id: "item-3a",
        name: "TODO — item",
        brand: "TODO",
        price: "$—",
        url: "https://example.com/TODO",
        commissioned: true,
      },
    ],
  },
];

/** Flat list of everything she sells herself, for /shop. */
export const directItems: DirectItem[] = looks
  .flatMap((look) => look.items)
  .filter((item): item is DirectItem => item.kind === "direct");

export function getLook(slug: string): Look | undefined {
  return looks.find((look) => look.slug === slug);
}

export function findDirectItem(id: string): DirectItem | undefined {
  return directItems.find((item) => item.id === id);
}

export function formatAmount(amount: number, currency: string): string {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: currency.toUpperCase(),
  }).format(amount / 100);
}

/**
 * FTC requires commissioned links to be disclosed clearly and conspicuously.
 * This string is rendered anywhere affiliate links appear — do not remove it
 * without replacing it with equivalent disclosure.
 */
export const AFFILIATE_DISCLOSURE =
  "Some links earn a commission. It costs you nothing and never decides what goes on this page.";
