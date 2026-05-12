"use client";

import type { ButtonHTMLAttributes } from "react";

type ButtonVariant = "primary" | "outline";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
}

const baseStyles =
  "inline-flex items-center justify-center rounded-xl px-6 py-3 h-11 sm:h-12 w-auto font-bold transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9638FF] focus-visible:ring-offset-2 whitespace-nowrap gap-2 overflow-hidden border border-transparent";

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-[#9638FF] text-white hover:bg-[#A85FFF] " +
    "disabled:bg-[#333333] disabled:text-[#e6e6e6] disabled:border-transparent disabled:cursor-not-allowed",
  outline:
    "bg-transparent text-white border-[#9638FF] hover:bg-[#9638FF] hover:text-white " +
    "disabled:bg-transparent disabled:text-[#666666] disabled:border-[#666666] disabled:cursor-not-allowed",
};

export function Button({
  className,
  variant = "primary",
  type = "button",
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={`${baseStyles} ${variantStyles[variant]} ${className ?? ""}`.trim()}
      {...props}
    >
      <span className="relative z-10">{children}</span>
    </button>
  );
}