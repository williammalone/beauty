import Link from "next/link";
import type { Look } from "@/content/shop";
import { Frame } from "./Frame";

export function LookCard({ look }: { look: Look }) {
  const count = look.items.length;

  return (
    <li className="group">
      <Link href={`/looks/${look.slug}`} className="block">
        <Frame
          src={look.image}
          alt={look.title}
          tone={look.tone}
          aspect="aspect-[4/5]"
          className="transition-transform duration-500 ease-[var(--ease-soft)] group-hover:-translate-y-1"
        />
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <h3 className="font-display text-xl text-ink transition-colors group-hover:text-coral">
            {look.title}
          </h3>
          <p className="shrink-0 text-xs uppercase tracking-[0.14em] text-teal">
            {count} {count === 1 ? "piece" : "pieces"}
          </p>
        </div>
        <p className="mt-1.5 text-sm leading-relaxed text-muted">
          {look.caption}
        </p>
      </Link>
    </li>
  );
}
