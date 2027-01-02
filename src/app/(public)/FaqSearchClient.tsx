"use client";

import { useState } from "react";
import Link from "next/link";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { FAQS, type FaqItem } from "@/data/publicContent";
import { Accordion } from "@/components/ui/Accordion";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField } from "@/components/ui/FormField";
import { Input } from "@/components/ui/Input";
import styles from "./secondary.module.css";

const CATEGORIES: Array<FaqItem["category"]> = [
  "Getting started",
  "Training and visits",
  "Membership and payments",
];

export function FaqSearchClient() {
  const [query, setQuery] = useState("");
  const normalized = query.trim().toLowerCase();

  const filtered = normalized
    ? FAQS.filter(
        (item) =>
          item.question.toLowerCase().includes(normalized) ||
          item.answer.toLowerCase().includes(normalized) ||
          item.category.toLowerCase().includes(normalized),
      )
    : FAQS;

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-32)" }}>
      <div style={{ maxWidth: "32rem" }}>
        <FormField label="Search parent questions" helperText="Try registration, training days or kits">
          {(props) => (
            <Input
              {...props}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              leadingIcon={<MagnifyingGlass size={16} />}
              placeholder="Search parent FAQs"
            />
          )}
        </FormField>
      </div>

      {filtered.length === 0 ? (
        <EmptyState
          title="We couldn’t find that question."
          description="Try a shorter search or contact the academy."
          action={
            <div className={styles.actions} style={{ marginTop: 0 }}>
              <Button variant="outlined" size="small" onClick={() => setQuery("")}>
                Clear search
              </Button>
              <Link href="/contact" className={styles.under}>
                Contact the academy
              </Link>
            </div>
          }
        />
      ) : (
        CATEGORIES.map((category) => {
          const items = filtered.filter((f) => f.category === category);
          if (items.length === 0) return null;
          return (
            <section key={category}>
              <h2 className={styles.subHeading}>{category}</h2>
              <Accordion
                items={items.map((faq) => ({
                  value: faq.id,
                  title: faq.question,
                  content: (
                    <div>
                      <p style={{ margin: 0 }}>{faq.answer}</p>
                      {faq.actionLabel && faq.actionHref && (
                        <Link href={faq.actionHref} className={styles.under} style={{ marginTop: "var(--spacing-8)" }}>
                          {faq.actionLabel}
                        </Link>
                      )}
                    </div>
                  ),
                }))}
              />
            </section>
          );
        })
      )}
    </div>
  );
}
