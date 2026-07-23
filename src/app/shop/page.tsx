import type { Metadata } from "next";
import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { BuyButton } from "@/components/BuyButton";
import { directItems, formatAmount } from "@/content/shop";
import { isStripeConfigured } from "@/lib/stripe";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Shop — ${site.name}`,
  description: "The things she makes and sells herself.",
};

export default function ShopPage() {
  const sellable = directItems.filter((item) => item.amount > 0);
  const configured = isStripeConfigured();

  return (
    <>
      <Nav />
      <main className="flex-1 pt-32">
        <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
          <h1 className="font-display max-w-2xl text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Straight from her.
          </h1>
          <p className="mt-5 max-w-md text-base leading-relaxed text-muted">
            Everything on this page she makes and ships herself. Everything on{" "}
            <Link href="/looks" className="text-coral underline-offset-4 hover:underline">
              the looks pages
            </Link>{" "}
            belongs to someone else.
          </p>

          {!configured && (
            <p
              role="status"
              className="mt-8 max-w-lg rounded-soft border border-line bg-butter/40 px-5 py-4 text-sm text-ink"
            >
              <strong className="font-display">Checkout is not live yet.</strong>{" "}
              Add <code className="text-xs">STRIPE_SECRET_KEY</code> to{" "}
              <code className="text-xs">.env.local</code> to start taking
              payments. Buy buttons will explain this rather than fail silently.
            </p>
          )}

          {sellable.length === 0 ? (
            <p className="mt-14 max-w-md text-base leading-relaxed text-muted">
              Nothing here yet. Add a{" "}
              <code className="text-xs">kind: &quot;direct&quot;</code> item with
              a real price in{" "}
              <code className="text-xs">src/content/shop.ts</code> and it will
              appear on this page automatically.
            </p>
          ) : (
            <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {sellable.map((item) => (
                <li key={item.id}>
                  <Frame
                    src={item.image}
                    alt={item.name}
                    tone="butter"
                    aspect="aspect-square"
                  />
                  <div className="mt-4 flex items-baseline justify-between gap-4">
                    <h2 className="font-display text-xl text-ink">
                      {item.name}
                    </h2>
                    <p className="shrink-0 text-sm text-muted">
                      {formatAmount(item.amount, item.currency)}
                    </p>
                  </div>
                  {item.note && (
                    <p className="mt-1.5 text-sm leading-relaxed text-muted">
                      {item.note}
                    </p>
                  )}
                  <BuyButton
                    itemId={item.id}
                    label="Buy"
                    soldOut={item.soldOut}
                    className="mt-4 inline-block"
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>
      <Footer />
    </>
  );
}
