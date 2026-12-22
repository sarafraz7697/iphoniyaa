import type { ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/cn";

const variants = {
  primary: "bg-brand text-white hover:bg-brand-strong",
  accent: "bg-accent text-ink hover:brightness-105",
  dark: "bg-ink text-white hover:bg-ink-soft",
  outline: "border border-line bg-surface text-ink hover:border-ink",
  ghost: "text-ink hover:bg-sunken",
};

const sizes = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export type ButtonStyle = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
};

export function buttonClass({ variant = "primary", size = "md" }: ButtonStyle = {}) {
  return cn(
    "inline-flex items-center justify-center gap-2 rounded-md font-bold",
    "transition duration-200 ease-out-soft active:scale-[0.97]",
    "disabled:pointer-events-none disabled:opacity-45",
    variants[variant],
    sizes[size],
  );
}

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & ButtonStyle) {
  return <button type={type} className={cn(buttonClass({ variant, size }), className)} {...props} />;
}
