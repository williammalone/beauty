import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

export const metadata = { title: "Thank you" };

export default function SuccessPage() {
  return (
    <>
      <Nav />
      <main className="flex flex-1 items-center pt-32">
        <section className="mx-auto max-w-xl px-6 pb-24 text-center md:pb-32">
          <h1 className="font-display text-5xl leading-tight tracking-tight text-ink">
            Thank you.
          </h1>
          <p className="mt-5 text-base leading-relaxed text-muted">
            Your order&apos;s in and a receipt is on its way to your inbox.
          </p>
          <Link
            href="/looks"
            className="mt-9 inline-block rounded-pill bg-ink px-6 py-3 text-sm text-paper transition-colors hover:bg-teal"
          >
            Back to the looks
          </Link>
        </section>
      </main>
      <Footer />
    </>
  );
}
