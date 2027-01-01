import { Badge } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import styles from "./CitationCard.module.css";

export interface CitationCardProps {
  title: string;
  sourceRef: string;
  excerpt: string;
}

export function CitationCard({ title, sourceRef, excerpt }: CitationCardProps) {
  return (
    <Card>
      <div className={styles.header}>
        <strong className={styles.title}>{title}</strong>
        <Badge tone="info">{sourceRef}</Badge>
      </div>
      <p className={styles.excerpt}>{excerpt}</p>
    </Card>
  );
}
