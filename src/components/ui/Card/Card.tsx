import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./Card.module.css";

export interface CardProps extends HTMLAttributes<HTMLDivElement> {
  elevation?: "flat" | "raised" | "floating";
  selected?: boolean;
  interactive?: boolean;
}

export function Card({
  elevation = "flat",
  selected = false,
  interactive = false,
  className,
  children,
  ...rest
}: CardProps) {
  return (
    <div
      className={cn(
        styles.card,
        elevation === "raised" && styles.raised,
        elevation === "floating" && styles.floating,
        selected && styles.selected,
        interactive && styles.interactive,
        className,
      )}
      {...rest}
    >
      {children}
    </div>
  );
}
