import Link from "next/link";
import type { Metadata } from "next";
import { SITE_INFO } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Card } from "@/components/ui/Card";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Contact | Fortune Football Academy",
  description: "Choose a topic to contact Fortune Football Academy in Lagos.",
};

export default function ContactPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>Contact · Lagos</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>Talk to the academy.</h1>
        <p className={styles.lead}>
          Choosing a programme, planning a visit or checking the cost of joining? Pick the topic closest to your
          question.
        </p>
      </section>

      <section className={styles.contentSection}>
        <div className={styles.grid2}>
          <Card elevation="raised">
            <h2 style={{ margin: 0 }}>Enquiry topics</h2>
            <ul className={styles.list}>
              <li>
                <Link href="/enquire?programme=unsure" className={styles.under}>
                  Help me choose a programme
                </Link>
              </li>
              <li>
                <Link href="/enquire?topic=fees" className={styles.under}>
                  Ask about fees
                </Link>
              </li>
              <li>
                <Link href="/enquire?topic=visit" className={styles.under}>
                  Plan a visit
                </Link>
              </li>
              <li>
                <Link href="/faqs" className={styles.under}>
                  Browse parent questions
                </Link>
              </li>
            </ul>
          </Card>

          <Card elevation="raised">
            <h2 style={{ margin: 0 }}>Already a member?</h2>
            <p style={{ margin: 0 }}>
              Keep player records, medical information and payment references out of public messages. Use your usual
              private academy contact for account questions.
            </p>
          </Card>
        </div>
      </section>

      <section id="privacy" className={styles.tintedSection}>
        <h2 className={styles.subHeading}>{SITE_INFO.privacy.title}</h2>
        <p style={{ maxWidth: "62ch" }}>{SITE_INFO.privacy.body}</p>
      </section>
    </>
  );
}
