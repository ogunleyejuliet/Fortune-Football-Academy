import type { ReactNode } from "react";
import { Badge } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import styles from "./ProgrammeCard.module.css";

export interface ProgrammeCardProps {
  title: string;
  eligibility: string;
  priceLabel: string;
  summary: string;
  highlights: string[];
  action?: ReactNode;
}

export function ProgrammeCard({
  title,
  eligibility,
  priceLabel,
  summary,
  highlights,
  action,
}: ProgrammeCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <h3 className={styles.title}>{title}</h3>
        <Badge tone="info">{eligibility}</Badge>
      </div>
      <div className={styles.price}>{priceLabel}</div>
      <p className={styles.summary}>{summary}</p>
      <ul className={styles.highlights}>
        {highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      {action}
    </Card>
  );
}
