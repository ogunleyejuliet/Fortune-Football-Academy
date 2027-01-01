import { cn } from "@/lib/cn";
import type { NavItem } from "../Sidebar";
import styles from "./BottomNavigation.module.css";

export interface BottomNavigationProps {
  items: NavItem[];
  "aria-label"?: string;
  className?: string;
}

export function BottomNavigation({
  items,
  "aria-label": ariaLabel = "Mobile bottom navigation",
  className,
}: BottomNavigationProps) {
  return (
    <nav aria-label={ariaLabel} className={cn(styles.bar, className)}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          disabled={item.disabled}
          aria-current={item.active ? "page" : undefined}
          onClick={item.onSelect}
          className={cn(styles.item, item.active && styles.active)}
        >
          {item.icon && <span aria-hidden="true">{item.icon}</span>}
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
  );
}
