import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import { DescriptionList } from "../../ui/DescriptionList";
import styles from "./MembershipCard.module.css";

export interface MembershipCardProps {
  playerName: string;
  planName: string;
  statusLabel: string;
  statusTone?: BadgeTone;
  coverageDates: string;
  nextRenewal: string;
  action?: ReactNode;
}

export function MembershipCard({
  playerName,
  planName,
  statusLabel,
  statusTone = "success",
  coverageDates,
  nextRenewal,
  action,
}: MembershipCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <strong className={styles.title}>{playerName}</strong>
        <Badge tone={statusTone}>{statusLabel}</Badge>
      </div>
      <DescriptionList
        items={[
          { term: "Plan", description: planName },
          { term: "Coverage", description: coverageDates },
          { term: "Renewal date", description: nextRenewal },
        ]}
      />
      {action}
    </Card>
  );
}
