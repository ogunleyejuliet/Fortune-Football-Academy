import Link from "next/link";
import type { Metadata } from "next";
import { cn } from "@/lib/cn";
import { FaqSearchClient } from "../FaqSearchClient";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Parent FAQs | Fortune Football Academy",
  description: "Answers on registration, Foundation, Talent Development, training visits, and sibling payments.",
};

export default function FaqsPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>Parent FAQs</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>Before you join.</h1>
        <p className={styles.lead}>
          Answers to common questions about registration, programmes, training visits, and payments.
        </p>
      </section>

      <section className={styles.contentSection}>
        <FaqSearchClient />
        <div className={styles.actions}>
          <Link href="/enquire" className={themeStyles.ffaAngledBtn}>
            Register your kid
          </Link>
          <Link href="/contact" className={styles.under}>
            Contact the academy
          </Link>
        </div>
      </section>
    </>
  );
}
