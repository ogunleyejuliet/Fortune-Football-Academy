import { cn } from "@/lib/cn";
import styles from "./Divider.module.css";

export interface DividerProps {
  orientation?: "horizontal" | "vertical";
  className?: string;
}

export function Divider({ orientation = "horizontal", className }: DividerProps) {
  return (
    <hr
      aria-orientation={orientation}
      className={cn(orientation === "horizontal" ? styles.horizontal : styles.vertical, className)}
    />
  );
}
