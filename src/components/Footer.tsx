import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-line py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-6 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {site.name}
        </p>

        <ul className="flex items-center gap-6">
          {site.socials.map((s) => (
            <li key={s.label}>
              <a
                href={s.href}
                className="transition-colors hover:text-punch"
                rel="noopener noreferrer"
              >
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
