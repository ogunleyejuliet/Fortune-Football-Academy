import { cn } from "@/lib/cn";
import styles from "./Avatar.module.css";

export interface AvatarProps {
  name: string;
  src?: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

function getInitials(name: string): string {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? "")
    .join("");
}

export function Avatar({ name, src, size = "md", className }: AvatarProps) {
  return (
    <span className={cn(styles.avatar, styles[size], className)} aria-label={name}>
      {src ? <img src={src} alt={name} className={styles.img} /> : getInitials(name)}
    </span>
  );
}
