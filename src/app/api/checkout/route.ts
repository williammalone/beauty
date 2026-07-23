import { NextResponse } from "next/server";
import { findDirectItem } from "@/content/shop";
import { getSiteOrigin, getStripe } from "@/lib/stripe";

/**
 * Creates a Stripe Checkout Session.
 *
 * The client sends only an item id. Price, currency, and name are looked up
 * server-side — a client that posts its own amount is ignored, so nobody can
 * buy a $68 jacket for $0.68 by editing a fetch call.
 */
export async function POST(req: Request) {
  let itemId: unknown;

  try {
    const body = await req.json();
    itemId = body?.itemId;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  if (typeof itemId !== "string") {
    return NextResponse.json({ error: "Missing itemId." }, { status: 400 });
  }

  const item = findDirectItem(itemId);

  if (!item) {
    return NextResponse.json({ error: "Item not found." }, { status: 404 });
  }

  if (item.soldOut) {
    return NextResponse.json({ error: "That one's gone." }, { status: 409 });
  }

  if (!item.stripePriceId && item.amount <= 0) {
    return NextResponse.json(
      { error: "This item has no price set yet." },
      { status: 409 },
    );
  }

  try {
    const stripe = getStripe();
    const origin = getSiteOrigin(req);

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      // Prefer a real Stripe Price when one exists; otherwise build the line
      // item inline from server-side data.
      line_items: [
        item.stripePriceId
          ? { price: item.stripePriceId, quantity: 1 }
          : {
              quantity: 1,
              price_data: {
                currency: item.currency,
                unit_amount: item.amount,
                product_data: { name: item.name },
              },
            },
      ],
      success_url: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/checkout/cancelled`,
      metadata: { itemId: item.id },
    });

    if (!session.url) {
      throw new Error("Stripe returned a session with no URL.");
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Checkout failed.";
    console.error("[checkout]", message);

    // Configuration problems are safe and useful to surface; anything else
    // stays generic so Stripe internals don't leak to the browser.
    const isConfigError = message.includes("STRIPE_SECRET_KEY");

    return NextResponse.json(
      {
        error: isConfigError
          ? message
          : "Could not start checkout. Please try again.",
      },
      { status: isConfigError ? 503 : 500 },
    );
  }
}
