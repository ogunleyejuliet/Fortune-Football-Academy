import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getSpacingTokens } from "./foundationData";

function SpacingView() {
  const items = getSpacingTokens();

  return (
    <FoundationPage
      title="Spacing"
      description="All 13 spacing scale tokens from design-tokens.json."
    >
      <FoundationSection title="Scale">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
          {items.map((item) => (
            <div
              key={item.cssVar}
              style={{
                display: "grid",
                gridTemplateColumns: "140px 80px 1fr",
                alignItems: "center",
                gap: "var(--spacing-16)",
                padding: "var(--spacing-12)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-small)",
                border: "1px solid var(--color-outline-variant)",
              }}
            >
              <code style={{ fontSize: "var(--type-caption-font-size)" }}>{item.cssVar}</code>
              <span style={{ fontSize: "var(--type-body-sm-font-size)" }}>{item.value}</span>
              <div
                style={{
                  width: `var(${item.cssVar})`,
                  height: "var(--spacing-16)",
                  backgroundColor: "var(--color-primary)",
                  borderRadius: "var(--radius-small)",
                }}
              />
            </div>
          ))}
        </div>
      </FoundationSection>
    </FoundationPage>
  );
}

const meta: Meta<typeof SpacingView> = {
  title: "Foundations/Spacing",
  component: SpacingView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SpacingView>;

export const Default: Story = {};
