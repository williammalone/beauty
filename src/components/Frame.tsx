import Image from "next/image";

const tones = {
  coral: "from-coral/70 via-butter/40 to-paper",
  teal: "from-teal/55 via-teal/15 to-sand",
  butter: "from-butter via-sand to-paper",
} as const;

export type Tone = keyof typeof tones;

type FrameProps = {
  /** Real asset under /public. When absent, a soft gradient stands in. */
  src?: string;
  alt?: string;
  tone?: Tone;
  /** Tailwind aspect utility, e.g. "aspect-[4/5]". */
  aspect?: string;
  className?: string;
  priority?: boolean;
};

/**
 * Image well with a graceful placeholder, so layout and rhythm are correct
 * before any photography exists.
 */
export function Frame({
  src,
  alt = "",
  tone = "coral",
  aspect = "aspect-[4/5]",
  className = "",
  priority = false,
}: FrameProps) {
  return (
    <div
      className={`grain relative isolate overflow-hidden rounded-soft bg-sand ${aspect} ${className}`}
    >
      {src ? (
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
          priority={priority}
        />
      ) : (
        <div
          aria-hidden
          className={`absolute inset-0 bg-gradient-to-br ${tones[tone]}`}
        >
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-butter/60 blur-2xl" />
          <div className="absolute -bottom-12 -left-8 h-44 w-44 rounded-full bg-teal/25 blur-3xl" />
        </div>
      )}
    </div>
  );
}
