import Link from "next/link";
import { site } from "@/content/site";
import { Frame } from "./Frame";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 md:pt-40">
      {/* Soft light bloom behind the type */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-[34rem] w-[34rem] -translate-x-1/2 rounded-full bg-butter/50 blur-[110px]"
      />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-6 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="reveal">
          <p className="text-xs uppercase tracking-[0.22em] text-teal">
            {site.hero.eyebrow}
          </p>

          <h1 className="font-display mt-6 text-5xl leading-[1.03] tracking-tight text-ink sm:text-6xl lg:text-7xl">
            {site.hero.heading.map((line, i) => (
              <span key={line} className="block">
                {i === site.hero.heading.length - 1 ? (
                  <em className="not-italic text-coral">{line}</em>
                ) : (
                  line
                )}
              </span>
            ))}
          </h1>

          <p className="mt-7 max-w-md text-pretty text-base leading-relaxed text-muted">
            {site.hero.body}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-3">
            <Link
              href={site.hero.primaryCta.href}
              className="rounded-pill bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-teal"
            >
              {site.hero.primaryCta.label}
            </Link>
            <Link
              href={site.hero.secondaryCta.href}
              className="rounded-pill border border-line px-6 py-3 text-sm text-ink transition-colors hover:border-coral hover:text-coral"
            >
              {site.hero.secondaryCta.label}
            </Link>
          </div>
        </div>

        <div className="reveal relative [animation-delay:120ms]">
          <Frame tone="coral" aspect="aspect-[4/5]" priority />
          <div className="absolute -bottom-8 -left-6 hidden w-40 sm:block">
            <Frame tone="teal" aspect="aspect-square" />
          </div>
        </div>
      </div>
    </section>
  );
}
