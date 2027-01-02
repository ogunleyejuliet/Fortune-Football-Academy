import type { Metadata } from "next";
import { cn } from "@/lib/cn";
import { EnquiryForm } from "@/components/marketing/EnquiryForm";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Register Your Kid | Fortune Football Academy",
  description: "Send an enquiry to Fortune Football Academy in Lagos. No payment is due today.",
};

export default async function EnquirePage({
  searchParams,
}: {
  searchParams: Promise<{ programme?: string; topic?: string }>;
}) {
  const params = await searchParams;

  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>Enquiries · Lagos</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>Let’s find the right programme.</h1>
        <p className={styles.lead}>
          An academy representative will contact you to discuss training and fees. Choose “Not sure yet” if you’d like
          help. No payment is due today.
        </p>
      </section>

      <section className={styles.contentSection}>
        <div style={{ maxWidth: "42rem" }}>
          <EnquiryForm initialProgramme={params.programme} initialTopic={params.topic} />
        </div>
      </section>
    </>
  );
}
