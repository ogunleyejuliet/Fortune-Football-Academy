import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Sidebar.module.css";

export interface NavItem {
  id: string;
  label: string;
  icon?: ReactNode;
  active?: boolean;
  disabled?: boolean;
  badge?: ReactNode;
  onSelect?: () => void;
}

export interface SidebarProps {
  items: NavItem[];
  "aria-label"?: string;
  className?: string;
}

export function Sidebar({ items, "aria-label": ariaLabel = "Primary navigation", className }: SidebarProps) {
  return (
    <nav aria-label={ariaLabel} className={cn(styles.sidebar, className)}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={item.disabled}
          aria-current={item.active ? "page" : undefined}
          onClick={item.onSelect}
          className={cn(styles.item, item.active && styles.active)}
        >
          <span className={styles.left}>
            {item.icon && <span aria-hidden="true">{item.icon}</span>}
            <span>{item.label}</span>
          </span>
          {item.badge}
        </button>
      ))}
    </nav>
  );
}
