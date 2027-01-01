import type { ReactNode } from "react";
import { List } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { IconButton } from "../IconButton";
import styles from "./Topbar.module.css";

export interface TopbarProps {
  brand: ReactNode;
  navigation?: ReactNode;
  actions?: ReactNode;
  onMenuClick?: () => void;
  menuLabel?: string;
  className?: string;
}

export function Topbar({
  brand,
  navigation,
  actions,
  onMenuClick,
  menuLabel = "Open navigation menu",
  className,
}: TopbarProps) {
  return (
    <header className={cn(styles.topbar, className)}>
      <div className={styles.left}>
        {onMenuClick && (
          <IconButton aria-label={menuLabel} icon={<List size={20} />} variant="ghost" onClick={onMenuClick} />
        )}
        {brand}
      </div>
      {navigation}
      {actions && <div className={styles.right}>{actions}</div>}
    </header>
  );
}
