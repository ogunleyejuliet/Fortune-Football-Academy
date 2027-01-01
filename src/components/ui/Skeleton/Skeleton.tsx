import { cn } from "@/lib/cn";
import styles from "./Skeleton.module.css";

export interface SkeletonProps {
  width?: string;
  height?: string;
  pill?: boolean;
}

export function Skeleton({ width = "100%", height = "var(--spacing-16)", pill = false }: SkeletonProps) {
  return <span aria-hidden="true" className={cn(styles.skeleton, pill && styles.pill)} style={{ width, height }} />;
}
