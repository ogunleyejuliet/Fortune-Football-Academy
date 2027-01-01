import type { ReactNode } from "react";

export function FoundationPage({
  title,
  description,
  children,
}: {
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <main
      style={{
        padding: "var(--spacing-24) var(--spacing-16)",
        maxWidth: "72rem",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-32)",
      }}
    >
      <header style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
        <h1
          style={{
            margin: 0,
            color: "var(--color-on-background)",
            fontFamily: "var(--type-heading-lg-font-family)",
            fontSize: "var(--type-heading-lg-font-size)",
            fontWeight: "var(--type-heading-lg-font-weight)",
            lineHeight: "var(--type-heading-lg-line-height)",
            letterSpacing: "var(--type-heading-lg-letter-spacing)",
          }}
        >
          {title}
        </h1>
        <p
          style={{
            margin: 0,
            color: "var(--color-on-surface-variant)",
            fontFamily: "var(--type-body-md-font-family)",
            fontSize: "var(--type-body-md-font-size)",
            fontWeight: "var(--type-body-md-font-weight)",
            lineHeight: "var(--type-body-md-line-height)",
            letterSpacing: "var(--type-body-md-letter-spacing)",
          }}
        >
          {description}
        </p>
      </header>
      {children}
    </main>
  );
}

export function FoundationSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)" }}>
      <h2
        style={{
          margin: 0,
          color: "var(--color-on-background)",
          fontFamily: "var(--type-heading-md-font-family)",
          fontSize: "var(--type-heading-md-font-size)",
          fontWeight: "var(--type-heading-md-font-weight)",
          lineHeight: "var(--type-heading-md-line-height)",
          letterSpacing: "var(--type-heading-md-letter-spacing)",
        }}
      >
        {title}
      </h2>
      {children}
    </section>
  );
}
