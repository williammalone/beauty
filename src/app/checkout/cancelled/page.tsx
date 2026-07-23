import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata = { title: "Checkout cancelled" };

export default function CancelledPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 items-center pt-32">
        <section className="mx-auto max-w-xl px-6 pb-24 text-center md:pb-32">
          <h1 className="font-display text-5xl leading-tight tracking-tight text-ink">
            No harm done.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Nothing was charged. It&apos;ll be here if you change your mind.
          </p>
          <Link
            href="/shop"
            className="mt-9 inline-block rounded-pill bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-teal"
          >
            Back to the shop
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
