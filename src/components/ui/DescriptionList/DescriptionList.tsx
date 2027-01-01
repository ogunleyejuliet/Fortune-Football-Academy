import type { ReactNode } from "react";
import styles from "./DescriptionList.module.css";

export interface DescriptionItem {
  term: string;
  description: ReactNode;
}

export interface DescriptionListProps {
  items: DescriptionItem[];
}

export function DescriptionList({ items }: DescriptionListProps) {
  return (
    <dl className={styles.list}>
      {items.map((item) => (
        <div key={item.term} className={styles.item}>
          <dt className={styles.term}>{item.term}</dt>
          <dd className={styles.desc}>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
