import type { Meta, StoryObj } from "@storybook/nextjs-vite";

function FoundationsOverview() {
  const colourSwatches = [
    { name: "--color-background", fg: "--color-on-background", label: "Background / On Background" },
    { name: "--color-surface", fg: "--color-on-surface", label: "Surface / On Surface" },
    { name: "--color-surface-container", fg: "--color-on-surface", label: "Surface Container / On Surface" },
    { name: "--color-primary", fg: "--color-on-primary", label: "Primary / On Primary" },
    { name: "--color-secondary", fg: "--color-on-secondary", label: "Secondary / On Secondary" },
  ];

  const typographySamples = [
    { token: "display-sm", label: "Display SM · 85 active players" },
    { token: "heading-lg", label: "Heading LG · Fortune Football Academy" },
    { token: "heading-md", label: "Heading MD · Membership overview" },
    { token: "body-lg", label: "Body LG · Every touch counts." },
    { token: "body-md", label: "Body MD · Application foundation is running." },
    { token: "label-md", label: "Label MD · Player name" },
    { token: "caption", label: "Caption · Updated 5 minutes ago" },
  ];

  const spacingTokens = ["--spacing-4", "--spacing-8", "--spacing-12", "--spacing-16", "--spacing-24", "--spacing-32"];
  const radiusTokens = ["--radius-none", "--radius-small", "--radius-medium", "--radius-large", "--radius-pill"];
  const shadowTokens = ["--ffa-soft-shadow", "--ffa-medium-shadow", "--ffa-hard-shadow"];

  return (
    <main
      style={{
        padding: "var(--spacing-24) var(--spacing-16)",
        maxWidth: "64rem",
        margin: "0 auto",
        display: "flex",
        flexDirection: "column",
        gap: "var(--spacing-32)",
      }}
    >
      <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
        <img
          src="/brand/logo.svg"
          alt="Fortune Football Academy"
          width={264}
          height={66}
          className="ffa-foundation-logo ffa-foundation-logo-light"
        />
        <img
          src="/brand/logo-light.svg"
          alt="Fortune Football Academy"
          width={264}
          height={66}
          className="ffa-foundation-logo ffa-foundation-logo-dark"
        />
        <h1 className="ffa-foundation-title">Design System Foundations</h1>
        <p className="ffa-foundation-status">
          Verification overview of Fortune Football Academy tokens in light and dark themes.
        </p>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--type-heading-md-font-family)",
            fontSize: "var(--type-heading-md-font-size)",
            fontWeight: "var(--type-heading-md-font-weight)",
            lineHeight: "var(--type-heading-md-line-height)",
            letterSpacing: "var(--type-heading-md-letter-spacing)",
          }}
        >
          Semantic Colours
        </h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: "var(--spacing-12)",
          }}
        >
          {colourSwatches.map((item) => (
            <div
              key={item.name}
              style={{
                backgroundColor: `var(${item.name})`,
                color: `var(${item.fg})`,
                padding: "var(--spacing-16)",
                borderRadius: "var(--radius-medium)",
                border: "var(--border-width-thin, 1px) solid var(--color-outline-variant)",
                display: "flex",
                flexDirection: "column",
                gap: "var(--spacing-4)",
              }}
            >
              <strong
                style={{
                  fontFamily: "var(--type-label-md-font-family)",
                  fontSize: "var(--type-label-md-font-size)",
                  fontWeight: "var(--type-label-md-font-weight)",
                }}
              >
                {item.label}
              </strong>
              <code
                style={{
                  fontSize: "var(--type-caption-font-size)",
                  lineHeight: "var(--type-caption-line-height)",
                }}
              >
                {item.name} / {item.fg}
              </code>
            </div>
          ))}
        </div>
        <p className="ffa-foundation-status">
          Muted text role: <code>--color-on-surface-variant</code>
        </p>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--type-heading-md-font-family)",
            fontSize: "var(--type-heading-md-font-size)",
            fontWeight: "var(--type-heading-md-font-weight)",
            lineHeight: "var(--type-heading-md-line-height)",
            letterSpacing: "var(--type-heading-md-letter-spacing)",
          }}
        >
          Typography Scale
        </h2>
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
          {typographySamples.map((sample) => (
            <div
              key={sample.token}
              style={{
                padding: "var(--spacing-12)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-small)",
                border: "1px solid var(--color-outline-variant)",
              }}
            >
              <div
                style={{
                  fontFamily: `var(--type-${sample.token}-font-family)`,
                  fontSize: `var(--type-${sample.token}-font-size)`,
                  fontWeight: `var(--type-${sample.token}-font-weight)`,
                  lineHeight: `var(--type-${sample.token}-line-height)`,
                  letterSpacing: `var(--type-${sample.token}-letter-spacing)`,
                }}
              >
                {sample.label}
              </div>
              <code style={{ color: "var(--color-on-surface-variant)", fontSize: "var(--type-caption-font-size)" }}>
                --type-{sample.token}-*
              </code>
            </div>
          ))}
        </div>
      </section>

      <section style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
        <h2
          style={{
            margin: 0,
            fontFamily: "var(--type-heading-md-font-family)",
            fontSize: "var(--type-heading-md-font-size)",
            fontWeight: "var(--type-heading-md-font-weight)",
            lineHeight: "var(--type-heading-md-line-height)",
            letterSpacing: "var(--type-heading-md-letter-spacing)",
          }}
        >
          Spacing, Radius &amp; Shadows
        </h2>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-16)" }}>
          {spacingTokens.map((token) => (
            <div key={token} style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-4)" }}>
              <div
                style={{
                  width: `var(${token})`,
                  height: "var(--spacing-16)",
                  backgroundColor: "var(--color-primary)",
                }}
              />
              <code style={{ fontSize: "var(--type-caption-font-size)" }}>{token}</code>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-16)" }}>
          {radiusTokens.map((token) => (
            <div
              key={token}
              style={{
                padding: "var(--spacing-16)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                border: "1px solid var(--color-outline)",
                borderRadius: `var(${token})`,
              }}
            >
              <code style={{ fontSize: "var(--type-caption-font-size)" }}>{token}</code>
            </div>
          ))}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-24)" }}>
          {shadowTokens.map((token) => (
            <div
              key={token}
              style={{
                padding: "var(--spacing-16)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-medium)",
                boxShadow: `var(${token})`,
              }}
            >
              <code style={{ fontSize: "var(--type-caption-font-size)" }}>{token}</code>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

const meta: Meta<typeof FoundationsOverview> = {
  title: "Foundations/Overview",
  component: FoundationsOverview,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FoundationsOverview>;

export const Default: Story = {};
