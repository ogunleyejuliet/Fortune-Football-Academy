import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./Stack.module.css";

export type SpacingStep = 0 | 4 | 8 | 12 | 16 | 20 | 24 | 32 | 40 | 48 | 64;

export interface StackProps extends HTMLAttributes<HTMLDivElement> {
  direction?: "vertical" | "horizontal";
  gap?: SpacingStep;
  align?: "start" | "center" | "end" | "stretch";
  justify?: "start" | "center" | "end" | "between";
  wrap?: boolean;
}

export function Stack({
  direction = "vertical",
  gap = 12,
  align = "stretch",
  justify = "start",
  wrap = false,
  className,
  style,
  children,
  ...rest
}: StackProps) {
  const justifyMap = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    between: "space-between",
  } as const;

  const alignMap = {
    start: "flex-start",
    center: "center",
    end: "flex-end",
    stretch: "stretch",
  } as const;

  return (
    <div
      className={cn(styles.stack, styles[direction], wrap && styles.wrap, className)}
      style={{
        gap: `var(--spacing-${gap})`,
        alignItems: alignMap[align],
        justifyContent: justifyMap[justify],
        ...style,
      }}
      {...rest}
    >
      {children}
    </div>
  );
}
