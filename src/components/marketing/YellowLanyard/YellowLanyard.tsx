"use client";

import { useState } from "react";
import { SITE_INFO } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import styles from "./YellowLanyard.module.css";

function LanyardSequence() {
  return (
    <div className={styles.loop}>
      {SITE_INFO.lanyardItems.map((item) => (
        <span key={item} style={{ display: "inline-flex", alignItems: "center", gap: "max(24px, 3vw)" }}>
          <span className={styles.text}>{item}</span>
          <svg
            className={styles.ball}
            viewBox="0 0 32 32"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="16" cy="16" r="14" />
            <path fill="currentColor" d="M16 9l7 5-3 8h-8l-3-8Z" />
            <path d="M16 9V2M23 14l7-3M20 22l5 6M12 22l-5 6M9 14l-7-3" />
          </svg>
        </span>
      ))}
    </div>
  );
}

export function YellowLanyard() {
  const [paused, setPaused] = useState(false);

  return (
    <div className={cn(styles.band, paused && styles.stopped)} aria-label="Academy banner">
      <div className={styles.ribbon} aria-hidden="true">
        <LanyardSequence />
        <LanyardSequence />
        <LanyardSequence />
        <LanyardSequence />
      </div>
      <button
        type="button"
        className={styles.pause}
        aria-pressed={paused}
        aria-label={paused ? "Play scrolling banner" : "Pause scrolling banner"}
        onClick={() => setPaused((prev) => !prev)}
      />
    </div>
  );
}
