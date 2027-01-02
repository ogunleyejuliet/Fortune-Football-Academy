import Link from "next/link";
import type { Metadata } from "next";
import { ABOUT_CONTENT } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import { DescriptionList } from "@/components/ui/DescriptionList";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "About | Fortune Football Academy",
  description: ABOUT_CONTENT.intro,
};

export default function AboutPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>{ABOUT_CONTENT.label}</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>{ABOUT_CONTENT.heading}</h1>
        <p className={styles.lead}>{ABOUT_CONTENT.lead}</p>
      </section>

      <section className={styles.contentSection}>
        <p style={{ maxWidth: "62ch", fontSize: "var(--type-body-lg-font-size)", lineHeight: "var(--type-body-lg-line-height)" }}>
          {ABOUT_CONTENT.intro}
        </p>
        <div className={styles.grid2} style={{ marginTop: "var(--spacing-24)" }}>
          <Card elevation="raised">
            <h2 style={{ margin: 0 }}>{ABOUT_CONTENT.mission.title}</h2>
            <p style={{ margin: 0 }}>{ABOUT_CONTENT.mission.body}</p>
          </Card>
          <Card elevation="raised">
            <h2 style={{ margin: 0 }}>{ABOUT_CONTENT.vision.title}</h2>
            <p style={{ margin: 0 }}>{ABOUT_CONTENT.vision.body}</p>
          </Card>
        </div>
      </section>

      <section className={styles.tintedSection}>
        <h2 className={styles.subHeading}>What we value</h2>
        <DescriptionList
          items={ABOUT_CONTENT.values.map((v) => ({
            term: v.name,
            description: v.detail,
          }))}
        />
      </section>

      <section className={styles.contentSection}>
        <h2 className={styles.subHeading}>What families can expect</h2>
        <div className={styles.grid3}>
          {ABOUT_CONTENT.expectations.map((item) => (
            <Card key={item.title}>
              <h3 style={{ margin: 0 }}>{item.title}</h3>
              <p style={{ margin: 0 }}>{item.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className={styles.tintedSection}>
        <h2 className={styles.subHeading}>Our journey</h2>
        <ul className={styles.list}>
          {ABOUT_CONTENT.journey.map((item) => (
            <li key={item.year}>
              <strong>{item.year}</strong> · {item.event}
            </li>
          ))}
        </ul>
        <div className={styles.actions}>
          <Link href="/programmes" className={themeStyles.ffaAngledBtn}>
            Explore the programmes
          </Link>
          <Link href="/coaches" className={styles.under}>
            Meet the coaching team
          </Link>
        </div>
      </section>
    </>
  );
}
