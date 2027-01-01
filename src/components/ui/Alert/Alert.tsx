import type { ReactNode } from "react";
import { CheckCircle, Info, Warning, WarningCircle } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import styles from "./Alert.module.css";

export type AlertTone = "info" | "success" | "warning" | "error" | "neutral";

export interface AlertProps {
  tone?: AlertTone;
  title: string;
  description?: string;
  action?: ReactNode;
  className?: string;
}

const ICONS: Record<AlertTone, ReactNode> = {
  info: <Info size={20} />,
  success: <CheckCircle size={20} />,
  warning: <Warning size={20} />,
  error: <WarningCircle size={20} />,
  neutral: <Info size={20} />,
};

export function Alert({ tone = "info", title, description, action, className }: AlertProps) {
  const isUrgent = tone === "error" || tone === "warning";

  return (
    <div role={isUrgent ? "alert" : "status"} className={cn(styles.alert, styles[tone], className)}>
      <div className={styles.left}>
        <span className={styles.icon} aria-hidden="true">
          {ICONS[tone]}
        </span>
        <div className={styles.body}>
          <p className={styles.title}>{title}</p>
          {description && <p className={styles.message}>{description}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
