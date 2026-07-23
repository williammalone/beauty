import { site } from "@/content/site";
import { Frame } from "./Frame";

export function About() {
  return (
    <section id="about" className="border-t border-line/70 py-24 md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="grid grid-cols-2 gap-4 self-start">
          <Frame tone="teal" aspect="aspect-[3/4]" />
          <Frame tone="butter" aspect="aspect-[3/4]" className="mt-10" />
        </div>

        <div>
          <h2 className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {site.about.heading}
          </h2>

          <div className="mt-7 space-y-5 text-base leading-relaxed text-muted">
            {site.about.body.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t border-line pt-8">
            {site.about.stats.map((stat) => (
              <div key={stat.label}>
                <dt className="sr-only">{stat.label}</dt>
                <dd className="font-display text-3xl text-coral">
                  {stat.value}
                </dd>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-muted">
                  {stat.label}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
