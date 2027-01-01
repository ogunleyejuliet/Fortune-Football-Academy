import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import { DescriptionList } from "../../ui/DescriptionList";
import styles from "./TrainingSessionCard.module.css";

export interface TrainingSessionCardProps {
  groupName: string;
  dateTime: string;
  venue: string;
  coachName: string;
  eligibilityLabel: string;
  eligibilityTone?: BadgeTone;
  action?: ReactNode;
}

export function TrainingSessionCard({
  groupName,
  dateTime,
  venue,
  coachName,
  eligibilityLabel,
  eligibilityTone = "success",
  action,
}: TrainingSessionCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <strong className={styles.title}>{groupName}</strong>
        <Badge tone={eligibilityTone}>{eligibilityLabel}</Badge>
      </div>
      <DescriptionList
        items={[
          { term: "Time", description: dateTime },
          { term: "Venue", description: venue },
          { term: "Coach", description: coachName },
        ]}
      />
      {action}
    </Card>
  );
}
