"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { List, X } from "@phosphor-icons/react";
import { SITE_INFO } from "@/data/publicContent";
import { cn } from "@/lib/cn";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import themeStyles from "@/app/(public)/public-theme.module.css";
import styles from "./MarketingHeader.module.css";

export function MarketingHeader() {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [signInOpen, setSignInOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuBtnRef = useRef<HTMLButtonElement>(null);
  const dropContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (dropdownOpen) {
        setDropdownOpen(false);
        toggleRef.current?.focus();
      } else if (mobileOpen) {
        setMobileOpen(false);
        menuBtnRef.current?.focus();
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (dropContainerRef.current && !dropContainerRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("click", handleClickOutside);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("click", handleClickOutside);
    };
  }, [dropdownOpen, mobileOpen]);

  const closeMenus = () => {
    setDropdownOpen(false);
    setMobileOpen(false);
  };

  return (
    <>
      <header className={styles.header}>
        <Link href="/" className={styles.brandLink} aria-label="Fortune Football Academy home" onClick={closeMenus}>
          <img
            src="/brand/logo.svg"
            alt="Fortune Football Academy"
            width={238}
            height={60}
            className={styles.brandLogoDesktop}
          />
          <img
            src="/brand/favicon.svg"
            alt="Fortune Football Academy"
            width={40}
            height={44}
            className={styles.brandLogoMobile}
          />
        </Link>

        <nav id="public-primary-nav" aria-label="Primary navigation" className={cn(styles.nav, mobileOpen && styles.navOpen)}>
          <div ref={dropContainerRef} className={styles.drop}>
            <button
              ref={toggleRef}
              type="button"
              aria-expanded={dropdownOpen}
              aria-controls="academy-submenu"
              className={styles.dropBtn}
              onClick={() => setDropdownOpen((prev) => !prev)}
            >
              The Academy ▾
            </button>
            {dropdownOpen && (
              <div id="academy-submenu" className={styles.sub}>
                <Link href="/about" className={styles.navLink} onClick={closeMenus}>
                  About us
                </Link>
                <Link href="/coaches" className={styles.navLink} onClick={closeMenus}>
                  Coaching
                </Link>
                <Link href="/facilities" className={styles.navLink} onClick={closeMenus}>
                  Facilities &amp; visits
                </Link>
                <Link href="/#kits" className={styles.navLink} onClick={closeMenus}>
                  Our kits
                </Link>
              </div>
            )}
          </div>
          <Link href="/programmes" className={styles.navLink} onClick={closeMenus}>
            Programmes
          </Link>
          <Link href="/faqs" className={styles.navLink} onClick={closeMenus}>
            FAQs
          </Link>
          <Link href="/contact" className={styles.navLink} onClick={closeMenus}>
            Contact
          </Link>
          <button
            type="button"
            className={styles.account}
            onClick={() => {
              closeMenus();
              setSignInOpen(true);
            }}
          >
            Sign in
          </button>
        </nav>

        <Link href="/enquire" className={styles.cta} onClick={closeMenus}>
          Register your kid
        </Link>

        <button
          ref={menuBtnRef}
          type="button"
          className={styles.hamb}
          aria-expanded={mobileOpen}
          aria-controls="public-primary-nav"
          aria-label={mobileOpen ? "Close menu" : "Menu"}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={24} aria-hidden="true" /> : <List size={24} aria-hidden="true" />}
        </button>
      </header>

      <Modal
        open={signInOpen}
        onOpenChange={setSignInOpen}
        title={SITE_INFO.signInDialog.title}
        description={SITE_INFO.signInDialog.body}
        footer={
          <>
            <Button variant="outlined" onClick={() => setSignInOpen(false)}>
              Close
            </Button>
            <Link href={SITE_INFO.signInDialog.primaryHref} className={cn(themeStyles.ffaPublicPalette, styles.cta)} onClick={() => setSignInOpen(false)}>
              {SITE_INFO.signInDialog.primaryLabel}
            </Link>
          </>
        }
      >
        <p style={{ margin: 0 }}>
          Need help choosing a programme or planning a visit? Visit our{" "}
          <Link href="/contact" onClick={() => setSignInOpen(false)}>
            contact page
          </Link>
          .
        </p>
      </Modal>
    </>
  );
}
