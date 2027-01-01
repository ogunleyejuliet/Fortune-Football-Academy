import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getRadiusTokens } from "./foundationData";

function BorderRadiusView() {
  const items = getRadiusTokens();

  return (
    <FoundationPage
      title="Border Radius"
      description="All border radius tokens from design-tokens.json."
    >
      <FoundationSection title="Radius Tokens">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(180px, 1fr))",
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
                border: "1px solid var(--color-outline)",
                borderRadius: `var(${item.cssVar})`,
                display: "flex",
                flexDirection: "column",
                gap: "var(--spacing-4)",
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

const meta: Meta<typeof BorderRadiusView> = {
  title: "Foundations/Border Radius",
  component: BorderRadiusView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BorderRadiusView>;

export const Default: Story = {};
