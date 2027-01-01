import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "../FormField";
import { PasswordInput } from "./PasswordInput";

const meta: Meta<typeof PasswordInput> = {
  title: "Components/Forms/PasswordInput",
  component: PasswordInput,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PasswordInput>;

export const Default: Story = {
  render: () => (
    <div style={{ maxWidth: "24rem" }}>
      <FormField label="Password" required helperText="Minimum 12 characters.">
        {(props) => <PasswordInput {...props} defaultValue="example-passphrase" />}
      </FormField>
    </div>
  ),
};
