import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { TextLink } from "./TextLink";

const meta: Meta<typeof TextLink> = {
  title: "Components/Actions/TextLink",
  component: TextLink,
  tags: ["autodocs"],
  args: {
    href: "#programmes",
    children: "Compare Foundation and TDP",
    variant: "default",
  },
};

export default meta;
type Story = StoryObj<typeof TextLink>;

export const Playground: Story = {};

export const Variants: Story = {
  render: () => (
    <div style={{ display: "flex", gap: "var(--spacing-16)" }}>
      <TextLink href="#programmes">View approved programmes</TextLink>
      <TextLink href="#privacy" variant="muted">
        Privacy notice
      </TextLink>
    </div>
  ),
};
