import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ComponentProps, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost" | "outline" | "light" | "danger";

const variants: Record<Variant, string> = {
  primary:
    "bg-cedar text-parchment hover:bg-cedar-deep focus-visible:outline-cedar shadow-sm",
  secondary:
    "bg-moss text-parchment hover:bg-moss-soft focus-visible:outline-moss shadow-sm",
  ghost:
    "bg-transparent text-charcoal border border-line hover:border-cedar hover:text-cedar",
  outline:
    "bg-transparent text-white border-2 border-white hover:bg-white/15 focus-visible:outline-white",
  light:
    "bg-white text-cedar hover:bg-sand focus-visible:outline-white shadow-sm",
  danger: "bg-danger text-parchment hover:opacity-90",
};

type Common = {
  children: ReactNode;
  className?: string;
  variant?: Variant;
};

type ButtonAsButton = Common &
  ComponentProps<"button"> & {
    href?: undefined;
  };

type ButtonAsLink = Common & {
  href: string;
} & Omit<ComponentProps<typeof Link>, "href" | "className" | "children">;

export function Button({
  children,
  className,
  variant = "primary",
  ...props
}: ButtonAsButton | ButtonAsLink) {
  const classes = cn(
    "tap-target inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-base font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-60",
    variants[variant],
    className,
  );

  if ("href" in props && props.href) {
    const { href, ...rest } = props;
    return (
      <Link href={href} className={classes} {...rest}>
        {children}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button className={classes} {...buttonProps}>
      {children}
    </button>
  );
}
