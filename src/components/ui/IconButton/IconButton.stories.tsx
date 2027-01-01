import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Bell, PencilSimple, Trash } from "@phosphor-icons/react";
import { IconButton } from "./IconButton";

const meta: Meta<typeof IconButton> = {
  title: "Components/Actions/IconButton",
  component: IconButton,
  tags: ["autodocs"],
  args: {
    "aria-label": "Notifications",
    icon: <Bell size={20} />,
    variant: "ghost",
    size: "medium",
    disabled: false,
    loading: false,
  },
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof IconButton>;

export const Playground: Story = {};

export const VariantsAndSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--spacing-12)" }}>
      <IconButton aria-label="Edit small" icon={<PencilSimple size={16} />} variant="primary" size="small" />
      <IconButton aria-label="Notifications medium" icon={<Bell size={20} />} variant="outlined" size="medium" />
      <IconButton aria-label="Delete large" icon={<Trash size={24} />} variant="destructive" size="large" />
      <IconButton aria-label="Loading" icon={<Bell size={20} />} loading />
      <IconButton aria-label="Disabled" icon={<Bell size={20} />} disabled />
    </div>
  ),
};
