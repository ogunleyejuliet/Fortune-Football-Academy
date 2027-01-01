import type { ReactNode } from "react";
import { Card } from "../../ui/Card";
import styles from "./ChatMessage.module.css";

export interface ChatMessageProps {
  sender: "Guardian" | "Ask FFA";
  timestamp: string;
  message: string;
  citations?: ReactNode;
}

export function ChatMessage({ sender, timestamp, message, citations }: ChatMessageProps) {
  const isAssistant = sender === "Ask FFA";
  return (
    <Card className={isAssistant ? styles.assistant : styles.guardian}>
      <div className={styles.meta}>
        <strong>{sender}</strong>
        <span>{timestamp}</span>
      </div>
      <p className={styles.message}>{message}</p>
      {citations}
    </Card>
  );
}
