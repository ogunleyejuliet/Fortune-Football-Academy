import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import { getBreakpointTokens } from "./foundationData";

function BreakpointsView() {
  const items = getBreakpointTokens();

  return (
    <FoundationPage
      title="Breakpoints"
      description="All responsive breakpoint tokens from design-tokens.json."
    >
      <FoundationSection title="Viewport Breakpoints">
        <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
          {items.map((item) => (
            <div
              key={item.cssVar}
              style={{
                padding: "var(--spacing-16)",
                backgroundColor: "var(--color-surface)",
                color: "var(--color-on-surface)",
                borderRadius: "var(--radius-small)",
                border: "1px solid var(--color-outline-variant)",
                display: "flex",
                justifyContent: "space-between",
                flexWrap: "wrap",
                gap: "var(--spacing-8)",
              }}
            >
              <div>
                <strong style={{ fontSize: "var(--type-label-md-font-size)", marginRight: "var(--spacing-12)" }}>
                  {item.name}
                </strong>
                <code>{item.cssVar}</code>
              </div>
              <span>{item.value}</span>
            </div>
          ))}
        </div>
      </FoundationSection>
    </FoundationPage>
  );
}

const meta: Meta<typeof BreakpointsView> = {
  title: "Foundations/Breakpoints",
  component: BreakpointsView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BreakpointsView>;

export const Default: Story = {};
