import Link from "next/link";
import type { Metadata } from "next";
import { COACHES_CONTENT } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Coaches | Fortune Football Academy",
  description: COACHES_CONTENT.intro,
};

export default function CoachesPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>{COACHES_CONTENT.label}</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>{COACHES_CONTENT.heading}</h1>
        <p className={styles.lead}>{COACHES_CONTENT.intro}</p>
      </section>

      <section className={styles.contentSection}>
        <h2 className={styles.subHeading}>What coaching looks like</h2>
        <div className={styles.grid3}>
          {COACHES_CONTENT.pillars.map((pillar) => (
            <Card key={pillar.title} elevation="raised">
              <h3 style={{ margin: 0 }}>{pillar.title}</h3>
              <p style={{ margin: 0 }}>{pillar.body}</p>
            </Card>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href="/programmes" className={themeStyles.ffaAngledBtn}>
            Explore training programmes
          </Link>
          <Link href="/facilities" className={styles.under}>
            Plan a visit
          </Link>
        </div>
      </section>
    </>
  );
}
