import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FoundationPage, FoundationSection } from "./FoundationLayout";
import {
  APPROVED_CONTRAST_PAIRS,
  contrastRatio,
  getSemanticRoles,
} from "./foundationData";

function SemanticColoursView() {
  const roles = getSemanticRoles();
  const byRole = new Map(roles.map((r) => [r.role, r]));

  return (
    <FoundationPage
      title="Semantic Colours"
      description={`All ${roles.length} semantic colour roles per theme from design-tokens.json, with light/dark values, primitive references, usage guidance, and WCAG contrast ratios.`}
    >
      <FoundationSection title="Paired Foreground & Background Contrast (WCAG AA 4.5:1)">
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
            gap: "var(--spacing-12)",
          }}
        >
          {APPROVED_CONTRAST_PAIRS.map((pair) => {
            const bg = byRole.get(pair.bg);
            const fg = byRole.get(pair.fg);
            const lightRatio = bg && fg ? contrastRatio(bg.lightHex, fg.lightHex) : 0;
            const darkRatio = bg && fg ? contrastRatio(bg.darkHex, fg.darkHex) : 0;
            const lightPass = lightRatio >= 4.5;
            const darkPass = darkRatio >= 4.5;

            return (
              <div
                key={`${pair.bg}-${pair.fg}`}
                style={{
                  backgroundColor: `var(--color-${pair.bg})`,
                  color: `var(--color-${pair.fg})`,
                  padding: "var(--spacing-16)",
                  borderRadius: "var(--radius-medium)",
                  border: "1px solid var(--color-outline-variant)",
                  display: "flex",
                  flexDirection: "column",
                  gap: "var(--spacing-8)",
                }}
              >
                <strong style={{ fontSize: "var(--type-label-lg-font-size)" }}>{pair.label}</strong>
                <code style={{ fontSize: "var(--type-caption-font-size)" }}>
                  --color-{pair.fg} on --color-{pair.bg}
                </code>
                <div style={{ fontSize: "var(--type-body-sm-font-size)" }}>
                  Light: {lightRatio.toFixed(2)}:1 ({lightPass ? "Pass AA" : "Below 4.5:1"}) · Dark:{" "}
                  {darkRatio.toFixed(2)}:1 ({darkPass ? "Pass AA" : "Below 4.5:1"})
                </div>
              </div>
            );
          })}
        </div>
      </FoundationSection>

      <FoundationSection title={`All ${roles.length} Semantic Roles (Light vs Dark)`}>
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              backgroundColor: "var(--color-surface)",
              color: "var(--color-on-surface)",
            }}
          >
            <thead>
              <tr style={{ backgroundColor: "var(--color-surface-container)", textAlign: "left" }}>
                <th style={{ padding: "var(--spacing-12) var(--spacing-16)" }}>Role</th>
                <th style={{ padding: "var(--spacing-12) var(--spacing-16)" }}>Light</th>
                <th style={{ padding: "var(--spacing-12) var(--spacing-16)" }}>Dark</th>
                <th style={{ padding: "var(--spacing-12) var(--spacing-16)" }}>Approved Usage</th>
              </tr>
            </thead>
            <tbody>
              {roles.map((row) => (
                <tr key={row.role} style={{ borderTop: "1px solid var(--color-outline-variant)" }}>
                  <td style={{ padding: "var(--spacing-12) var(--spacing-16)", verticalAlign: "top" }}>
                    <code>{row.cssVar}</code>
                  </td>
                  <td style={{ padding: "var(--spacing-12) var(--spacing-16)", verticalAlign: "top" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
                      <span
                        style={{
                          width: "var(--spacing-20)",
                          height: "var(--spacing-20)",
                          borderRadius: "var(--radius-small)",
                          backgroundColor: row.lightHex,
                          border: "1px solid var(--color-outline)",
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div>{row.lightHex}</div>
                        <code style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
                          {row.lightRef}
                        </code>
                      </div>
                    </div>
                  </td>
                  <td style={{ padding: "var(--spacing-12) var(--spacing-16)", verticalAlign: "top" }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
                      <span
                        style={{
                          width: "var(--spacing-20)",
                          height: "var(--spacing-20)",
                          borderRadius: "var(--radius-small)",
                          backgroundColor: row.darkHex,
                          border: "1px solid var(--color-outline)",
                          flexShrink: 0,
                        }}
                      />
                      <div>
                        <div>{row.darkHex}</div>
                        <code style={{ fontSize: "var(--type-caption-font-size)", color: "var(--color-on-surface-variant)" }}>
                          {row.darkRef}
                        </code>
                      </div>
                    </div>
                  </td>
                  <td
                    style={{
                      padding: "var(--spacing-12) var(--spacing-16)",
                      fontSize: "var(--type-body-sm-font-size)",
                      color: "var(--color-on-surface-variant)",
                      verticalAlign: "top",
                    }}
                  >
                    {row.usage}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </FoundationSection>
    </FoundationPage>
  );
}

const meta: Meta<typeof SemanticColoursView> = {
  title: "Foundations/Semantic Colours",
  component: SemanticColoursView,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof SemanticColoursView>;

export const Default: Story = {};
