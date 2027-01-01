import { cn } from "@/lib/cn";
import styles from "./Spinner.module.css";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  label?: string;
}

export function Spinner({ size = "md", label = "Loading" }: SpinnerProps) {
  return (
    <span role="status" className={styles.wrap}>
      <span className={cn(styles.spinner, styles[size])} aria-hidden="true" />
      <span className={styles.label}>{label}</span>
    </span>
  );
}
