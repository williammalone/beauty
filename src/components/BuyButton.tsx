"use client";

import { useState } from "react";

type BuyButtonProps = {
  itemId: string;
  label: string;
  soldOut?: boolean;
  className?: string;
};

export function BuyButton({
  itemId,
  label,
  soldOut = false,
  className = "",
}: BuyButtonProps) {
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function buy() {
    setPending(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ itemId }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data?.error ?? "Something went wrong.");
        setPending(false);
        return;
      }

      // Full navigation — Stripe Checkout is a hosted page, not a route here.
      window.location.assign(data.url);
    } catch {
      setError("Network error. Please try again.");
      setPending(false);
    }
  }

  if (soldOut) {
    return (
      <span className="inline-block rounded-pill border border-line px-5 py-2.5 text-sm text-muted">
        Sold
      </span>
    );
  }

  return (
    <span className={className}>
      <button
        type="button"
        onClick={buy}
        disabled={pending}
        className="rounded-pill bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-teal disabled:opacity-60"
      >
        {pending ? "Taking you to checkout…" : label}
      </button>
      {error && (
        <span role="alert" className="mt-2 block text-xs text-punch">
          {error}
        </span>
      )}
    </span>
  );
}
