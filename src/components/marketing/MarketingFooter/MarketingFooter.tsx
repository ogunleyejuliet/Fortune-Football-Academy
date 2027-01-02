import Link from "next/link";
import { SITE_INFO } from "@/data/publicContent";
import styles from "./MarketingFooter.module.css";

export function MarketingFooter() {
  return (
    <footer className={styles.footer}>
      <div className={styles.brand}>
        <img src="/brand/logo-light.svg" alt="Fortune Football Academy" width={220} height={55} />
        <p className={styles.tagline}>{SITE_INFO.tagline}</p>
        <small className={styles.meta}>{SITE_INFO.location}</small>
      </div>

      <div>
        <strong className={styles.heading}>The academy</strong>
        <Link href="/about" className={styles.link}>
          About us
        </Link>
        <Link href="/coaches" className={styles.link}>
          Coaching
        </Link>
        <Link href="/facilities" className={styles.link}>
          Facilities &amp; visits
        </Link>
        <Link href="/#kits" className={styles.link}>
          Our kits
        </Link>
      </div>

      <div>
        <strong className={styles.heading}>Programmes</strong>
        <Link href="/programmes#foundation" className={styles.link}>
          Foundation
        </Link>
        <Link href="/programmes#tdp" className={styles.link}>
          Talent Development
        </Link>
        <Link href="/programmes#compare" className={styles.link}>
          Compare programmes
        </Link>
        <Link href="/enquire" className={styles.link}>
          Register your kid
        </Link>
      </div>

      <div>
        <strong className={styles.heading}>Help</strong>
        <Link href="/faqs" className={styles.link}>
          Parent FAQs
        </Link>
        <Link href="/contact" className={styles.link}>
          Contact
        </Link>
        <Link href="/contact#privacy" className={styles.link}>
          Privacy notice
        </Link>
        <a href="#top" className={styles.link}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
