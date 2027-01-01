import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import { Divider } from "../../ui/Divider";
import styles from "./PaymentSummary.module.css";

export interface PaymentAllocationLine {
  childName: string;
  description: string;
  amountDueNow: string;
  futureAmount?: string;
}

export interface PaymentSummaryProps {
  payerName: string;
  statusLabel: string;
  statusTone?: BadgeTone;
  lines: PaymentAllocationLine[];
  totalDueNow: string;
  action?: ReactNode;
}

export function PaymentSummary({
  payerName,
  statusLabel,
  statusTone = "info",
  lines,
  totalDueNow,
  action,
}: PaymentSummaryProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <div>
          <strong className={styles.title}>Payment preview</strong>
          <div className={styles.payer}>Payer: {payerName}</div>
        </div>
        <Badge tone={statusTone}>{statusLabel}</Badge>
      </div>
      <div className={styles.lines}>
        {lines.map((line) => (
          <div key={`${line.childName}-${line.description}`} className={styles.line}>
            <div>
              <strong>{line.childName}</strong> — {line.description}
              {line.futureAmount && (
                <div className={styles.future}>Future instalments: {line.futureAmount}</div>
              )}
            </div>
            <strong>{line.amountDueNow}</strong>
          </div>
        ))}
      </div>
      <Divider />
      <div className={styles.totalRow}>
        <strong>Total due now</strong>
        <strong className={styles.totalValue}>{totalDueNow}</strong>
      </div>
      {action}
    </Card>
  );
}
