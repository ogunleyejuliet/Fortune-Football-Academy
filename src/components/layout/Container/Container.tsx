import type { HTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./Container.module.css";

export interface ContainerProps extends HTMLAttributes<HTMLDivElement> {
  size?: "sm" | "md" | "lg" | "full";
}

export function Container({ size = "lg", className, children, ...rest }: ContainerProps) {
  return (
    <div className={cn(styles.container, styles[size], className)} {...rest}>
      {children}
    </div>
  );
}
