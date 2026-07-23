import type { Metadata } from "next";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { LookCard } from "@/components/LookCard";
import { Disclosure } from "@/components/Disclosure";
import { looks } from "@/content/shop";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: `Looks — ${site.name}`,
  description: "Every look, and where each piece came from.",
};

export default function LooksPage() {
  return (
    <>
      <Nav />
      <main className="flex-1 pt-32">
        <section className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
          <h1 className="font-display max-w-2xl text-5xl leading-[1.05] tracking-tight text-ink sm:text-6xl">
            Every look, and where it came from.
          </h1>
          <Disclosure className="mt-6 max-w-md" />

          <ul className="mt-14 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {looks.map((look) => (
              <LookCard key={look.slug} look={look} />
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
