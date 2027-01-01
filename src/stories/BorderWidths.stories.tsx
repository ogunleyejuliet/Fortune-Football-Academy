import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getBorderWidthTokens } from "./foundationData";

function BorderWidthsView() {
  const items = getBorderWidthTokens();

  return (
    <FoundationPage
      title="Border Widths"
      description="All border width tokens from design-tokens.json."
    >
      <FoundationSection title="Stroke Widths">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: "var(--spacing-16)",
          }}
        >
          {items.map((item) => (
            <div
              key={item.cssVar}
              style={{
                padding: "var(--spacing-16)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-medium)",
                border: `var(${item.cssVar}) solid var(--color-primary)`,
                display: "flex",
                flexDirection: "column",
                gap: "var(--spacing-4)",
              }}
            >
              <strong style={{ fontSize: "var(--type-label-md-font-size)" }}>Width {item.name}</strong>
              <code style={{ fontSize: "var(--type-caption-font-size)" }}>{item.cssVar}</code>
              <span style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </FoundationSection>
    </FoundationPage>
  );
}

const meta: Meta<typeof BorderWidthsView> = {
  title: "Foundations/Border Widths",
  component: BorderWidthsView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BorderWidthsView>;

export const Default: Story = {};
