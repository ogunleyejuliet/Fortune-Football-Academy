import { Badge } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import { DescriptionList } from "../../ui/DescriptionList";
import styles from "./ReceiptSummary.module.css";

export interface ReceiptSummaryProps {
  receiptRef: string;
  paidAt: string;
  method: string;
  totalPaid: string;
  childrenCovered: string;
}

export function ReceiptSummary({
  receiptRef,
  paidAt,
  method,
  totalPaid,
  childrenCovered,
}: ReceiptSummaryProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <strong className={styles.title}>Receipt {receiptRef}</strong>
        <Badge tone="success">Confirmed</Badge>
      </div>
      <DescriptionList
        items={[
          { term: "Paid at", description: paidAt },
          { term: "Method", description: method },
          { term: "Children covered", description: childrenCovered },
          { term: "Total confirmed", description: totalPaid },
        ]}
      />
    </Card>
  );
}
