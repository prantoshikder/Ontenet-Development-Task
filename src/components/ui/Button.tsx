import Link from "next/link";
import type { ComponentProps } from "react";

const variants = {
  accent: "bg-accent text-black hover:bg-white",
  light: "bg-white text-black hover:bg-accent",
  outline:
    "border border-white/70 text-white hover:border-accent hover:text-accent",
} as const;

const sizes = {
  md: "h-10 min-w-33 px-6 text-sm",
  lg: "h-12 min-w-40 px-8 text-base",
} as const;

type StyleProps = {
  variant?: keyof typeof variants;
  size?: keyof typeof sizes;
  className?: string;
};

type LinkButtonProps = StyleProps &
  Omit<ComponentProps<typeof Link>, "className"> & { href: string };

type NativeButtonProps = StyleProps &
  Omit<ComponentProps<"button">, "className"> & { href?: never };

export type ButtonProps = LinkButtonProps | NativeButtonProps;

const base =
  "inline-flex cursor-pointer items-center justify-center font-medium transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:pointer-events-none disabled:opacity-50";

export default function Button({
  variant = "accent",
  size = "md",
  className = "",
  ...props
}: ButtonProps) {
  const classes = `${base} ${sizes[size]} ${variants[variant]} ${className}`;

  if (typeof props.href === "string") {
    return <Link {...(props as LinkButtonProps)} className={classes} />;
  }

  const { type = "button", ...rest } = props as NativeButtonProps;
  return <button type={type} {...rest} className={classes} />;
}
