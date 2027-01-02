import type { ReactNode } from "react";
import { MarketingFooter } from "@/components/marketing/MarketingFooter";
import { MarketingHeader } from "@/components/marketing/MarketingHeader";
import styles from "./public-theme.module.css";

export default function PublicLayout({ children }: { children: ReactNode }) {
  return (
    <div id="top" className={styles.ffaPublicShell}>
      <a href="#main-content" className={styles.ffaSkipLink}>
        Skip to main content
      </a>
      <MarketingHeader />
      <main id="main-content" className={styles.ffaPublicMain}>
        {children}
      </main>
      <MarketingFooter />
    </div>
  );
}
