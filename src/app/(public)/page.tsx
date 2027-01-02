import Link from "next/link";
import type { Metadata } from "next";
import { FAQS, HOME_CONTENT } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Accordion } from "@/components/ui/Accordion";
import { EnquiryForm } from "@/components/marketing/EnquiryForm";
import { KitShowcase } from "@/components/marketing/KitShowcase";
import { MatchdayHero } from "@/components/marketing/MatchdayHero";
import { YellowLanyard } from "@/components/marketing/YellowLanyard";
import themeStyles from "./public-theme.module.css";
import styles from "./home.module.css";

export const metadata: Metadata = {
  title: "Fortune Football Academy | Lagos",
  description: HOME_CONTENT.hero.supportingCopy,
};

export default function HomePage() {
  const featuredFaqs = FAQS.filter((item) => item.featuredOnHome);

  return (
    <>
      <MatchdayHero />
      <YellowLanyard />

      <section id="about" className={cn(styles.section, styles.split)}>
        <div>
          <img
            src="/images/Golden Hour Football Huddle.png"
            alt="Fortune Football Academy players gathered in a team huddle"
            width={1942}
            height={809}
            loading="lazy"
            className={styles.aboutImage}
          />
        </div>
        <div>
          <div className={styles.sectionLabel}>{HOME_CONTENT.academyIntro.label}</div>
          <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2)}>
            {HOME_CONTENT.academyIntro.heading}
          </h2>
          <p className={styles.bodyCopy}>{HOME_CONTENT.academyIntro.body}</p>
          <Link href={HOME_CONTENT.academyIntro.cta.href} className={styles.under}>
            {HOME_CONTENT.academyIntro.cta.label}
          </Link>
        </div>
      </section>

      <section id="programmes" className={styles.section}>
        <div className={styles.sectionLabel}>{HOME_CONTENT.programmes.label}</div>
        <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2)}>
          {HOME_CONTENT.programmes.heading}
        </h2>
        <div className={styles.programGrid}>
          {HOME_CONTENT.programmes.cards.map((card) => (
            <div key={card.title} className={styles.programCard}>
              <span className={styles.sectionLabel}>{card.eligibility}</span>
              <h3 className={styles.programTitle}>{card.title}</h3>
              <p className={styles.bodyCopy}>{card.description}</p>
              <div>
                <Link href={card.ctaHref} className={themeStyles.ffaAngledBtn}>
                  {card.ctaLabel}
                </Link>
              </div>
            </div>
          ))}
        </div>
        <p className={styles.bodyCopy}>
          <Link href={HOME_CONTENT.programmes.compareHref} className={styles.under}>
            {HOME_CONTENT.programmes.compareLabel}
          </Link>
          {" · "}
          <Link href={HOME_CONTENT.programmes.unsureHref} className={styles.under}>
            {HOME_CONTENT.programmes.unsureLabel}
          </Link>
        </p>
      </section>

      <section id="academy" className={cn(styles.section, styles.split)}>
        <div>
          <div className={styles.sectionLabel}>{HOME_CONTENT.coachingAndFacilities.coaching.label}</div>
          <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2)}>
            {HOME_CONTENT.coachingAndFacilities.coaching.heading}
          </h2>
          <p className={styles.quote}>{HOME_CONTENT.coachingAndFacilities.coaching.quote}</p>
          <p className={styles.bodyCopy}>{HOME_CONTENT.coachingAndFacilities.coaching.body}</p>
          <Link href={HOME_CONTENT.coachingAndFacilities.coaching.ctaHref} className={styles.under}>
            {HOME_CONTENT.coachingAndFacilities.coaching.ctaLabel}
          </Link>
        </div>

        <div id="visit">
          <div className={styles.sectionLabel}>{HOME_CONTENT.coachingAndFacilities.facilities.label}</div>
          <h3 className={styles.programTitle} style={{ marginTop: "var(--spacing-16)" }}>
            {HOME_CONTENT.coachingAndFacilities.facilities.heading}
          </h3>
          <p className={styles.bodyCopy}>{HOME_CONTENT.coachingAndFacilities.facilities.body}</p>
          <Link href={HOME_CONTENT.coachingAndFacilities.facilities.ctaHref} className={themeStyles.ffaAngledBtn}>
            {HOME_CONTENT.coachingAndFacilities.facilities.ctaLabel}
          </Link>
        </div>
      </section>

      <section id="steps" className={styles.section}>
        <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2)}>
          {HOME_CONTENT.steps.heading}
        </h2>
        <ol className={styles.stepsList}>
          {HOME_CONTENT.steps.items.map((step) => (
            <li key={step.title}>
              <h3 className={styles.stepTitle}>{step.title}</h3>
              <p className={styles.bodyCopy}>{step.body}</p>
            </li>
          ))}
        </ol>
        <Link href={HOME_CONTENT.steps.ctaHref} className={themeStyles.ffaAngledBtn}>
          {HOME_CONTENT.steps.ctaLabel}
        </Link>
      </section>

      <KitShowcase />

      <section id="parents" className={cn(styles.section, styles.split)}>
        <div>
          <div className={styles.sectionLabel}>{HOME_CONTENT.faqsSection.label}</div>
          <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2)}>
            {HOME_CONTENT.faqsSection.heading}
          </h2>
          <Link href={HOME_CONTENT.faqsSection.ctaHref} className={themeStyles.ffaAngledBtn}>
            {HOME_CONTENT.faqsSection.ctaLabel}
          </Link>
        </div>
        <div>
          <Accordion
            defaultValue={featuredFaqs[0]?.id}
            items={featuredFaqs.map((faq) => ({
              value: faq.id,
              title: faq.question,
              content: (
                <div>
                  <p style={{ margin: 0 }}>{faq.answer}</p>
                  {faq.actionLabel && faq.actionHref && (
                    <Link href={faq.actionHref} className={styles.under}>
                      {faq.actionLabel}
                    </Link>
                  )}
                </div>
              ),
            }))}
          />
        </div>
      </section>

      <section id="join" className={styles.joinSection}>
        <div>
          <div className={cn(styles.sectionLabel, styles.joinLabel)}>{HOME_CONTENT.joinSection.label}</div>
          <h2 className={cn(themeStyles.ffaDisplayHeading, styles.displayH2, styles.joinHeading)}>
            {HOME_CONTENT.joinSection.heading}
          </h2>
          <p className={styles.bodyCopy}>{HOME_CONTENT.joinSection.body}</p>
          <p className={styles.bodyCopy}>{HOME_CONTENT.joinSection.secondaryBody}</p>
          <p className={styles.bodyCopy}>
            <strong>{HOME_CONTENT.joinSection.note}</strong>
          </p>
        </div>
        <EnquiryForm />
      </section>
    </>
  );
}
