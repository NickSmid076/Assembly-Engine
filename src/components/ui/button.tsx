import { cva, type VariantProps } from "class-variance-authority";
import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

const button = cva(
  "inline-flex items-center justify-center gap-2 rounded-full border font-semibold whitespace-nowrap transition-[background-color,border-color,transform] duration-150 ease-out active:translate-y-px disabled:cursor-not-allowed disabled:opacity-45",
  {
    variants: {
      variant: {
        primary:
          "border-transparent bg-signal text-white hover:bg-signal-hover",
        outline: "border-ink-400 bg-white text-ink hover:border-ink",
        white: "border-transparent bg-white text-ink hover:bg-tint",
        ghost: "border-white/28 text-on-dark hover:border-white",
      },
      size: {
        md: "min-h-11 px-4.5 text-[15px]",
        lg: "min-h-13 px-6.5 text-[17px]",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  },
);

type Variants = VariantProps<typeof button>;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ComponentProps<"button"> & Variants) {
  return (
    <button
      type={type}
      className={cn(button({ variant, size }), className)}
      {...props}
    />
  );
}

export function ButtonLink({
  variant,
  size,
  className,
  href,
  ...props
}: ComponentProps<"a"> & Variants & { href: string }) {
  const cls = cn(button({ variant, size }), className);
  return href.startsWith("/") ? (
    <Link href={href} className={cls} {...props} />
  ) : (
    <a href={href} className={cls} {...props} />
  );
}
