import type { ReactNode } from "react";
import { Badge, type BadgeTone } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import { DescriptionList } from "../../ui/DescriptionList";
import styles from "./ApprovalCard.module.css";

export interface ApprovalCardProps {
  proposalId: string;
  actionSummary: string;
  requester: string;
  target: string;
  recipients: string;
  expiresAt: string;
  statusLabel: string;
  statusTone?: BadgeTone;
  actions?: ReactNode;
}

export function ApprovalCard({
  proposalId,
  actionSummary,
  requester,
  target,
  recipients,
  expiresAt,
  statusLabel,
  statusTone = "warning",
  actions,
}: ApprovalCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <strong className={styles.title}>
          {proposalId} · {actionSummary}
        </strong>
        <Badge tone={statusTone}>{statusLabel}</Badge>
      </div>
      <DescriptionList
        items={[
          { term: "Requester", description: requester },
          { term: "Target", description: target },
          { term: "Recipients", description: recipients },
          { term: "Lagos expiry", description: expiresAt },
        ]}
      />
      {actions && <div className={styles.actions}>{actions}</div>}
    </Card>
  );
}
