import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Table.module.css";

export interface TableColumn<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
}

export interface TableProps<T> {
  caption?: string;
  columns: Array<TableColumn<T>>;
  rows: T[];
  getRowKey: (row: T) => string;
  selectedKey?: string;
}

export function Table<T>({ caption, columns, rows, getRowKey, selectedKey }: TableProps<T>) {
  return (
    <div className={styles.region} tabIndex={0} role="region" aria-label={caption ?? "Data table"}>
      <table className={styles.table}>
        {caption && <caption className={styles.caption}>{caption}</caption>}
        <thead>
          <tr>
            {columns.map((col) => (
              <th key={col.key} scope="col" className={styles.th}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const key = getRowKey(row);
            return (
              <tr key={key} className={cn(styles.tr, selectedKey === key && styles.selected)}>
                {columns.map((col) => (
                  <td key={col.key} className={styles.td}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
