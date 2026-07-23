import { AFFILIATE_DISCLOSURE } from "@/content/shop";

/**
 * FTC disclosure. Must appear near the links it describes, not buried in a
 * footer or behind a "learn more" — that's the "clear and conspicuous" test.
 */
export function Disclosure({ className = "" }: { className?: string }) {
  return (
    <p className={`text-xs leading-relaxed text-muted ${className}`}>
      {AFFILIATE_DISCLOSURE}
    </p>
  );
}
