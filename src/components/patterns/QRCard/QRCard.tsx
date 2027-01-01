import type { ReactNode } from "react";
import { QrCode } from "@phosphor-icons/react";
import { Avatar } from "../../ui/Avatar";
import { Badge } from "../../ui/Badge";
import { Card } from "../../ui/Card";
import styles from "./QRCard.module.css";

export interface QRCardProps {
  playerName: string;
  playerId: string;
  academyContact: string;
  credentialStatus?: "Active" | "Revoked";
  action?: ReactNode;
}

export function QRCard({
  playerName,
  playerId,
  academyContact,
  credentialStatus = "Active",
  action,
}: QRCardProps) {
  return (
    <Card elevation="raised">
      <div className={styles.header}>
        <div className={styles.identity}>
          <Avatar name={playerName} size="lg" />
          <div>
            <strong className={styles.name}>{playerName}</strong>
            <span className={styles.meta}>
              {playerId} · {academyContact}
            </span>
          </div>
        </div>
        <Badge tone={credentialStatus === "Active" ? "success" : "error"}>{credentialStatus}</Badge>
      </div>
      <div aria-label={`QR identity credential for ${playerName}`} className={styles.qrBox}>
        <QrCode size={48} aria-hidden="true" />
        <span className={styles.qrCaption}>
          Opaque attendance credential (no billing or health data stored).
        </span>
      </div>
      {action}
    </Card>
  );
}
