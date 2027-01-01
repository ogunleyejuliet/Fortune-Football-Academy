import { X } from "@phosphor-icons/react";
import { IconButton } from "../IconButton";
import styles from "./Toast.module.css";

export interface ToastProps {
  title: string;
  description?: string;
  onDismiss?: () => void;
}

export function Toast({ title, description, onDismiss }: ToastProps) {
  return (
    <div role="status" aria-live="polite" className={styles.toast}>
      <div>
        <p className={styles.title}>{title}</p>
        {description && <p className={styles.description}>{description}</p>}
      </div>
      {onDismiss && (
        <IconButton
          size="small"
          variant="ghost"
          aria-label="Dismiss notification"
          icon={<X size={16} />}
          onClick={onDismiss}
        />
      )}
    </div>
  );
}
