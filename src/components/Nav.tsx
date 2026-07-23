"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { site } from "@/content/site";

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-line bg-paper/85 backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-6 py-5"
      >
        <Link
          href="/"
          className="font-display text-lg tracking-tight text-ink transition-colors hover:text-coral"
        >
          {site.name}
        </Link>

        <ul className="hidden items-center gap-9 md:flex">
          {site.nav.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                className="text-sm text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>

        <a
          href={`mailto:${site.email}`}
          className="hidden rounded-pill bg-ink px-5 py-2.5 text-sm text-paper transition-colors hover:bg-teal md:inline-block"
        >
          {site.contact.cta}
        </a>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="md:hidden"
        >
          <span className="block h-px w-6 bg-ink" />
          <span
            className={`mt-1.5 block h-px w-6 bg-ink transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span className="mt-1.5 block h-px w-6 bg-ink" />
        </button>
      </nav>

      {open && (
        <div
          id="mobile-nav"
          className="border-t border-line bg-paper px-6 pb-6 pt-2 md:hidden"
        >
          <ul className="flex flex-col gap-1">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block py-2.5 font-display text-2xl text-ink"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <a
            href={`mailto:${site.email}`}
            onClick={() => setOpen(false)}
            className="mt-4 inline-block rounded-pill bg-ink px-5 py-2.5 text-sm text-paper"
          >
            {site.contact.cta}
          </a>
        </div>
      )}
    </header>
  );
}
