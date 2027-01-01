import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { ArrowRight, Plus, Trash } from "@phosphor-icons/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  title: "Components/Actions/Button",
  component: Button,
  tags: ["autodocs"],
  args: {
    children: "Renew membership",
    variant: "primary",
    size: "medium",
    disabled: false,
    loading: false,
    fullWidth: false,
  },
  argTypes: {
    onClick: { action: "clicked" },
  },
};

export default meta;
type Story = StoryObj<typeof Button>;

export const Playground: Story = {};

export const AllVariants: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-12)" }}>
      <Button variant="primary">Primary</Button>
      <Button variant="secondary">Secondary</Button>
      <Button variant="outlined">Outlined</Button>
      <Button variant="ghost">Ghost</Button>
      <Button variant="destructive" leadingIcon={<Trash size={20} />}>
        Destructive
      </Button>
    </div>
  ),
};

export const AllSizes: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "var(--spacing-12)" }}>
      <Button size="small">Small</Button>
      <Button size="medium">Medium</Button>
      <Button size="large">Large</Button>
    </div>
  ),
};

export const WithIcons: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-12)" }}>
      <Button leadingIcon={<Plus size={20} />}>Add player</Button>
      <Button variant="outlined" trailingIcon={<ArrowRight size={20} />}>
        Continue to Paystack
      </Button>
      <Button variant="secondary" leadingIcon={<Plus size={20} />} trailingIcon={<ArrowRight size={20} />}>
        Register child
      </Button>
    </div>
  ),
};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-12)" }}>
      <Button disabled>Disabled</Button>
      <Button loading loadingText="Submitting...">
        Submit enquiry
      </Button>
      <Button variant="destructive" loading loadingText="Cancelling...">
        Cancel session
      </Button>
    </div>
  ),
};

export const FullWidthAndLongLabel: Story = {
  render: () => (
    <div style={{ maxWidth: "20rem" }}>
      <Button fullWidth>Continue to Paystack checkout for two siblings</Button>
    </div>
  ),
};
