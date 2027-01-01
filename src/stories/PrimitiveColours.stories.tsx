import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getPrimitiveFamilies } from "./foundationData";

function PrimitiveColoursView() {
  const { keyEntries, paletteFamilies } = getPrimitiveFamilies();

  return (
    <FoundationPage
      title="Primitive Colours"
      description="All key colours and tonal palettes generated from design-tokens/design-tokens.json, preserving original family grouping and tonal order."
    >
      <FoundationSection title="Key Colours">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
            gap: "var(--spacing-12)",
          }}
        >
          {keyEntries.map((entry) => (
            <div
              key={entry.cssVar}
              style={{
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                border: "1px solid var(--color-outline-variant)",
                borderRadius: "var(--radius-medium)",
                overflow: "hidden",
              }}
            >
              <div style={{ height: "var(--spacing-48)", backgroundColor: `var(${entry.cssVar})` }} />
              <div
                style={{
                  padding: "var(--spacing-12)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--spacing-4)",
                }}
              >
                <strong style={{ fontSize: "var(--type-label-md-font-size)" }}>{entry.name}</strong>
                <code style={{ fontSize: "var(--type-caption-font-size)" }}>{entry.cssVar}</code>
                <span style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
                  {entry.hex}
                </span>
              </div>
            </div>
          ))}
        </div>
      </FoundationSection>

      {paletteFamilies.map((group) => (
        <FoundationSection key={group.family} title={`Palette · ${group.family}`}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(160px, 1fr))",
              gap: "var(--spacing-12)",
            }}
          >
            {group.tokens.map((token) => (
              <div
                key={token.cssVar}
                style={{
                  backgroundColor: "var(--color-surface)",
                  color: "var(--color-on-surface)",
                  border: "1px solid var(--color-outline-variant)",
                  borderRadius: "var(--radius-small)",
                  overflow: "hidden",
                }}
              >
                <div style={{ height: "var(--spacing-40)", backgroundColor: `var(${token.cssVar})` }} />
                <div
                  style={{
                    padding: "var(--spacing-8)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "var(--spacing-4)",
                  }}
                >
                  <strong style={{ fontSize: "var(--type-label-sm-font-size)" }}>{token.tone}</strong>
                  <code style={{ fontSize: "var(--type-caption-font-size)" }}>{token.cssVar}</code>
                  <span
                    style={{
                      fontSize: "var(--type-caption-font-size)",
                      color: "var(--color-on-surface-variant)",
                    }}
                  >
                    {token.hex}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </FoundationSection>
      ))}
    </FoundationPage>
  );
}

const meta: Meta<typeof PrimitiveColoursView> = {
  title: "Foundations/Primitive Colours",
  component: PrimitiveColoursView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PrimitiveColoursView>;

export const Default: Story = {};
