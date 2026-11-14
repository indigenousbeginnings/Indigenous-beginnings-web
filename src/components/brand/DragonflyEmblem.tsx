import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  title?: string;
};

/** Circular Coast Salish–inspired dragonfly emblem placeholder. */
export function DragonflyEmblem({
  className,
  title = "Indigenous Beginnings dragonfly emblem",
}: Props) {
  return (
    <svg
      viewBox="0 0 96 96"
      role="img"
      aria-label={title}
      className={cn("shrink-0", className)}
    >
      <title>{title}</title>
      <circle cx="48" cy="48" r="46" fill="#EFE8DA" stroke="#6E3B2E" strokeWidth="2.5" />
      <circle cx="48" cy="48" r="40" fill="none" stroke="#2F4F3E" strokeWidth="1.25" opacity="0.55" />
      {/* Wings */}
      <path
        d="M48 46 C28 28 14 24 12 30 C10 36 24 44 40 48 C24 52 10 60 12 66 C14 72 28 68 48 50"
        fill="#6E3B2E"
        opacity="0.85"
      />
      <path
        d="M48 46 C68 28 82 24 84 30 C86 36 72 44 56 48 C72 52 86 60 84 66 C82 72 68 68 48 50"
        fill="#6E3B2E"
        opacity="0.85"
      />
      <path
        d="M48 48 C34 40 24 36 22 40 C20 44 30 50 42 52 C30 54 20 60 22 64 C24 68 34 64 48 54"
        fill="#2F4F3E"
        opacity="0.35"
      />
      <path
        d="M48 48 C62 40 72 36 74 40 C76 44 66 50 54 52 C66 54 76 60 74 64 C72 68 62 64 48 54"
        fill="#2F4F3E"
        opacity="0.35"
      />
      {/* Body */}
      <ellipse cx="48" cy="36" rx="5" ry="6.5" fill="#1F1E1C" />
      <path
        d="M48 41 C46 52 46 64 48 74 C50 64 50 52 48 41Z"
        fill="#1F1E1C"
      />
      <circle cx="46" cy="34" r="1.2" fill="#F7F3EB" />
      <circle cx="50" cy="34" r="1.2" fill="#F7F3EB" />
    </svg>
  );
}
