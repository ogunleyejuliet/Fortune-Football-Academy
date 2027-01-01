import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import styles from "./NotificationItem.module.css";

export interface NotificationItemProps {
  title: string;
  timestamp: string;
  category: string;
  tone?: BadgeTone;
  unread?: boolean;
  action?: ReactNode;
}

export function NotificationItem({
  title,
  timestamp,
  category,
  tone = "info",
  unread = false,
  action,
}: NotificationItemProps) {
  return (
    <Card selected={unread}>
      <div className={styles.header}>
        <Badge tone={tone}>{category}</Badge>
        <span className={styles.timestamp}>{timestamp}</span>
      </div>
      <strong className={styles.title}>{title}</strong>
      {action}
    </Card>
  );
}
