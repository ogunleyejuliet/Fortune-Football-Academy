import Link from "next/link";
import type { Metadata } from "next";
import { FACILITIES_CONTENT } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Facilities & Visits | Fortune Football Academy",
  description: FACILITIES_CONTENT.intro,
};

export default function FacilitiesPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>{FACILITIES_CONTENT.label}</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>{FACILITIES_CONTENT.heading}</h1>
        <p className={styles.lead}>{FACILITIES_CONTENT.intro}</p>
      </section>

      <section className={styles.contentSection}>
        <h2 className={styles.subHeading}>What to check before you travel</h2>
        <div className={styles.grid2}>
          {FACILITIES_CONTENT.checklist.map((item) => (
            <Card key={item.title} elevation="raised">
              <h3 style={{ margin: 0 }}>{item.title}</h3>
              <p style={{ margin: 0 }}>{item.body}</p>
            </Card>
          ))}
        </div>

        <div className={styles.actions}>
          <Link href="/enquire?topic=visit" className={themeStyles.ffaAngledBtn}>
            Ask about a visit
          </Link>
          <Link href="/contact" className={styles.under}>
            Contact the academy
          </Link>
        </div>
      </section>
    </>
  );
}
