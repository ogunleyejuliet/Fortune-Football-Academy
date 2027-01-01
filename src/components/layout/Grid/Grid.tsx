import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import type { SpacingStep } from "../Stack";
import styles from "./Grid.module.css";

export interface GridProps extends HTMLAttributes<HTMLDivElement> {
  gap?: SpacingStep;
  minColumnWidth?: string;
}

export function Grid({ gap = 16, minColumnWidth = "240px", className, style, children, ...rest }: GridProps) {
  return (
    <div
      className={cn(styles.grid, className)}
      style={{
        gap: `var(--spacing-${gap})`,
        gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${minColumnWidth}), 1fr))`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
