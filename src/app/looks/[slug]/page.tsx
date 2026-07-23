import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { Frame } from "@/components/Frame";
import { ItemList } from "@/components/ItemList";
import { Disclosure } from "@/components/Disclosure";
import { getLook, looks } from "@/content/shop";
import { site } from "@/content/site";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return looks.map((look) => ({ slug: look.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const look = getLook(slug);

  if (!look) return { title: `Not found — ${site.name}` };

  return {
    title: `${look.title} — ${site.name}`,
    description: look.caption,
  };
}

export default async function LookPage({ params }: Params) {
  const { slug } = await params;
  const look = getLook(slug);

  if (!look) notFound();

  return (
    <>
      <Nav />
      <main className="flex-1 pt-32">
        <article className="mx-auto max-w-6xl px-6 pb-24 md:pb-32">
          <Link
            href="/looks"
            className="text-sm text-muted transition-colors hover:text-coral"
          >
            ← All looks
          </Link>

          <div className="mt-8 grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
            <div className="self-start">
              <Frame
                src={look.image}
                alt={look.title}
                tone={look.tone}
                aspect="aspect-[4/5]"
                priority
              />
            </div>

            <div>
              <h1 className="font-display text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
                {look.title}
              </h1>
              <p className="mt-4 max-w-md text-base leading-relaxed text-muted">
                {look.caption}
              </p>

              <h2 className="mt-12 text-xs uppercase tracking-[0.22em] text-teal">
                In this look
              </h2>
              <div className="mt-5">
                <ItemList items={look.items} />
              </div>

              <Disclosure className="mt-6 max-w-md" />
            </div>
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}
