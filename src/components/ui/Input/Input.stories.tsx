import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { MagnifyingGlass } from "@phosphor-icons/react";
import { FormField } from "../FormField";
import { Input } from "./Input";

const meta: Meta<typeof Input> = {
  title: "Components/Forms/Input",
  component: Input,
  tags: ["autodocs"],
  args: {
    placeholder: "Enter guardian email",
    disabled: false,
    invalid: false,
    valid: false,
  },
};

export default meta;
type Story = StoryObj<typeof Input>;

export const Playground: Story = {};

export const States: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)", maxWidth: "24rem" }}>
      <FormField label="Guardian email" required helperText="Used for receipts and activation links.">
        {(props) => <Input {...props} type="email" placeholder="adebayo.family@example.com" />}
      </FormField>
      <FormField label="Search players">
        {(props) => <Input {...props} type="search" leadingIcon={<MagnifyingGlass size={16} />} placeholder="Search" />}
      </FormField>
      <FormField label="Date of birth">
        {(props) => <Input {...props} type="date" />}
      </FormField>
      <FormField label="Phone number" error="Enter a valid Nigerian mobile number.">
        {(props) => <Input {...props} type="tel" defaultValue="080" invalid />}
      </FormField>
      <FormField label="Verified reference">
        {(props) => <Input {...props} defaultValue="FFA-ENQ-2041" valid readOnly />}
      </FormField>
      <FormField label="Disabled field">
        {(props) => <Input {...props} defaultValue="Foundation (Locked)" disabled />}
      </FormField>
    </div>
  ),
};
