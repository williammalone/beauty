import type { Item } from "@/content/shop";
import { formatAmount } from "@/content/shop";
import { BuyButton } from "./BuyButton";

/**
 * The shoppable part of a look. Affiliate items link out; direct items
 * open Stripe Checkout. Both read as one list so the page doesn't feel
 * like two different stores bolted together.
 */
export function ItemList({ items }: { items: Item[] }) {
  return (
    <ul className="divide-y divide-line border-y border-line">
      {items.map((item) => (
        <li
          key={item.id}
          className="flex flex-wrap items-center justify-between gap-4 py-5"
        >
          <div className="min-w-0">
            <p className="font-display text-lg text-ink">{item.name}</p>
            <p className="mt-1 text-xs uppercase tracking-[0.14em] text-teal">
              {item.brand}
              {item.kind === "affiliate" && item.commissioned && (
                <span
                  title="This link earns a commission"
                  className="ml-2 rounded-pill bg-butter/70 px-2 py-0.5 text-[10px] tracking-normal text-ink"
                >
                  ad
                </span>
              )}
            </p>
            {item.note && (
              <p className="mt-2 max-w-sm text-sm text-muted">{item.note}</p>
            )}
          </div>

          <div className="flex shrink-0 items-center gap-4">
            {item.kind === "affiliate" ? (
              <>
                {item.price && (
                  <span className="text-sm text-muted">{item.price}</span>
                )}
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer sponsored"
                  className="rounded-pill border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-coral hover:text-coral"
                >
                  Shop
                </a>
              </>
            ) : (
              <>
                <span className="text-sm text-muted">
                  {item.amount > 0
                    ? formatAmount(item.amount, item.currency)
                    : "Price TBD"}
                </span>
                <BuyButton
                  itemId={item.id}
                  label="Buy"
                  soldOut={item.soldOut}
                />
              </>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
