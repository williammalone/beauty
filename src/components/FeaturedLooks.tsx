import Link from "next/link";
import { LookCard } from "./LookCard";
import { Disclosure } from "./Disclosure";
import { looks } from "@/content/shop";

export function FeaturedLooks() {
  const featured = looks.filter((look) => look.featured).slice(0, 3);

  return (
    <section id="looks" className="bg-sand/45 py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
              Shop the looks
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              Every piece she wears, tagged and linked. Nothing on here she
              wouldn&apos;t put on herself.
            </p>
          </div>
          <Link
            href="/looks"
            className="rounded-pill border border-line px-5 py-2.5 text-sm text-ink transition-colors hover:border-coral hover:text-coral"
          >
            See all looks
          </Link>
        </div>

        <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((look) => (
            <LookCard key={look.slug} look={look} />
          ))}
        </ul>

        <Disclosure className="mt-10 max-w-md" />
      </div>
    </section>
  );
}
