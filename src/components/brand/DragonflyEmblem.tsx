import Image from "next/image";
import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  title?: string;
  priority?: boolean;
};

/** Official Indigenous Beginnings logo (circular dragonfly emblem + wordmark). */
export function DragonflyEmblem({
  className,
  title = "Indigenous Beginnings",
  priority = false,
}: Props) {
  return (
    <Image
      src="/logo.svg"
      alt={title}
      width={512}
      height={485}
      unoptimized
      priority={priority}
      className={cn("shrink-0", className)}
    />
  );
}
