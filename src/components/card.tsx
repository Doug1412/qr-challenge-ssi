import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={`rounded-3xl bg-background-secondary p-6 text-content-primary ${className ?? ""}`.trim()}
      {...props}
    />
  );
}