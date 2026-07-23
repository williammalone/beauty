import Stripe from "stripe";

/**
 * Lazily constructed so the app still builds and renders without keys —
 * only the checkout route fails, and it fails with a clear message.
 */
let client: Stripe | null = null;

export function getStripe(): Stripe {
  const key = process.env.STRIPE_SECRET_KEY;

  if (!key) {
    throw new Error(
      "STRIPE_SECRET_KEY is not set. Copy .env.example to .env.local and add your key.",
    );
  }

  if (!client) {
    client = new Stripe(key);
  }

  return client;
}

export function isStripeConfigured(): boolean {
  return Boolean(process.env.STRIPE_SECRET_KEY);
}

/** Absolute origin for Stripe's success/cancel redirects. */
export function getSiteOrigin(req: Request): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured) return configured.replace(/\/$/, "");
  return new URL(req.url).origin;
}
