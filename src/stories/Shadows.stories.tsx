import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getShadowTokens } from "./foundationData";

function ShadowsView() {
  const items = getShadowTokens();

  return (
    <FoundationPage
      title="Shadows"
      description="All drop-shadow effect tokens from design-tokens.json."
    >
      <FoundationSection title="Elevation Shadows">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))",
            gap: "var(--spacing-24)",
          }}
        >
          {items.map((item) => (
            <div
              key={item.cssVar}
              style={{
                padding: "var(--spacing-24)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-medium)",
                boxShadow: `var(${item.cssVar})`,
                display: "flex",
                flexDirection: "column",
                gap: "var(--spacing-8)",
              }}
            >
              <strong style={{ fontSize: "var(--type-label-md-font-size)" }}>{item.name}</strong>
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

const meta: Meta<typeof ShadowsView> = {
  title: "Foundations/Shadows",
  component: ShadowsView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ShadowsView>;

export const Default: Story = {};
