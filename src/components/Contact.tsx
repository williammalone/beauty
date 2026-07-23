import { site } from "@/content/site";

export function Contact() {
  return (
    <section id="contact" className="px-6 pb-24 md:pb-32">
      <div className="grain relative mx-auto max-w-6xl overflow-hidden rounded-soft bg-butter/60 px-8 py-20 text-center md:px-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-paper/70 blur-3xl"
        />
        <div className="relative">
          <h2 className="font-display mx-auto max-w-2xl text-balance text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {site.contact.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-md text-base leading-relaxed text-teal">
            {site.contact.body}
          </p>
          <a
            href={`mailto:${site.email}`}
            className="mt-9 inline-block rounded-pill bg-ink px-7 py-3.5 text-sm text-paper transition-colors hover:bg-teal"
          >
            {site.email}
          </a>
        </div>
      </div>
    </section>
  );
}
