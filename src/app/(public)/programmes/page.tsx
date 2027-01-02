import Link from "next/link";
import type { Metadata } from "next";
import { PROGRAMMES_CONTENT } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/ui/Accordion";
import { Table } from "@/components/ui/Table";
import { ProgrammeCard } from "@/components/patterns/ProgrammeCard";
import themeStyles from "../public-theme.module.css";
import styles from "../secondary.module.css";

export const metadata: Metadata = {
  title: "Programmes | Fortune Football Academy",
  description: PROGRAMMES_CONTENT.intro,
};

export default function ProgrammesPage() {
  return (
    <>
      <section className={styles.heroBand}>
        <div className={styles.label}>{PROGRAMMES_CONTENT.label}</div>
        <h1 className={cn(themeStyles.ffaDisplayHeading, styles.heading)}>{PROGRAMMES_CONTENT.heading}</h1>
        <p className={styles.lead}>{PROGRAMMES_CONTENT.intro}</p>
      </section>

      <section id="foundation" className={styles.contentSection}>
        <div className={styles.grid2}>
          <ProgrammeCard
            title={PROGRAMMES_CONTENT.foundation.title}
            eligibility={PROGRAMMES_CONTENT.foundation.eligibility}
            priceLabel={PROGRAMMES_CONTENT.foundation.priceLabel}
            summary={PROGRAMMES_CONTENT.foundation.body}
            highlights={[...PROGRAMMES_CONTENT.foundation.highlights]}
            action={
              <div>
                <Link href={PROGRAMMES_CONTENT.foundation.ctaHref} className={themeStyles.ffaAngledBtn}>
                  {PROGRAMMES_CONTENT.foundation.ctaLabel}
                </Link>
              </div>
            }
          />

          <div id="tdp">
            <ProgrammeCard
              title={PROGRAMMES_CONTENT.tdp.title}
              eligibility={PROGRAMMES_CONTENT.tdp.eligibility}
              priceLabel={PROGRAMMES_CONTENT.tdp.priceLabel}
              summary={PROGRAMMES_CONTENT.tdp.body}
              highlights={[
                "Four structured phases over 12 months",
                "Compare Squad, Starting XI and Elite Track",
                "Applying does not guarantee admission",
              ]}
              action={
                <div>
                  <Link href={PROGRAMMES_CONTENT.tdp.ctaHref} className={themeStyles.ffaAngledBtn}>
                    {PROGRAMMES_CONTENT.tdp.ctaLabel}
                  </Link>
                </div>
              }
            />
          </div>
        </div>
      </section>

      <section className={styles.tintedSection}>
        <h2 className={styles.subHeading}>Inside the Talent Development Programme</h2>
        <Accordion
          defaultValue={PROGRAMMES_CONTENT.tdp.phases[0].id}
          items={PROGRAMMES_CONTENT.tdp.phases.map((p) => ({
            value: p.id,
            title: p.title,
            content: <p style={{ margin: 0 }}>{p.body}</p>,
          }))}
        />
      </section>

      <section id="compare" className={styles.contentSection}>
        <h2 className={styles.subHeading}>Compare programmes</h2>
        <Table
          caption="Foundation and Talent Development Programme comparison"
          getRowKey={(row) => row.feature}
          columns={[
            { key: "feature", header: "Area", render: (r) => <strong>{r.feature}</strong> },
            { key: "foundation", header: "Foundation", render: (r) => r.foundation },
            { key: "tdp", header: "Talent Development", render: (r) => r.tdp },
          ]}
          rows={[...PROGRAMMES_CONTENT.comparison]}
        />
      </section>

      <section id="fees" className={styles.tintedSection}>
        <h2 className={styles.subHeading}>{PROGRAMMES_CONTENT.fees.heading}</h2>
        <p style={{ maxWidth: "62ch" }}>{PROGRAMMES_CONTENT.fees.body}</p>
        <p style={{ maxWidth: "62ch" }}>{PROGRAMMES_CONTENT.fees.tdpBody}</p>
        <div className={styles.actions}>
          <Link href="/enquire?topic=fees" className={themeStyles.ffaAngledBtn}>
            Ask about current fees
          </Link>
          <Link href="/enquire?programme=unsure" className={styles.under}>
            Help me choose
          </Link>
        </div>
      </section>
    </>
  );
}
