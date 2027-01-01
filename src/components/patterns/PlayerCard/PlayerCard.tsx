import type { ReactNode } from "react";
import { Avatar } from "../../ui/Avatar";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import styles from "./PlayerCard.module.css";

export interface PlayerCardProps {
  name: string;
  playerRef: string;
  programme: string;
  groupName?: string;
  statusLabel: string;
  statusTone?: BadgeTone;
  action?: ReactNode;
}

export function PlayerCard({
  name,
  playerRef,
  programme,
  groupName,
  statusLabel,
  statusTone = "success",
  action,
}: PlayerCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <div className={styles.identity}>
          <Avatar name={name} />
          <div>
            <strong className={styles.name}>{name}</strong>
            <span className={styles.meta}>
              {playerRef} · {programme}
              {groupName ? ` · ${groupName}` : " · Placement pending"}
            </span>
          </div>
        </div>
        <Badge tone={statusTone}>{statusLabel}</Badge>
      </div>
      {action}
    </Card>
  );
}
