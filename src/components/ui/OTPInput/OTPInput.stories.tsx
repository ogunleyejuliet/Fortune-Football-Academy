import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "../FormField";
import { OTPInput } from "./OTPInput";

const meta: Meta<typeof OTPInput> = {
  title: "Components/Forms/OTPInput",
  component: OTPInput,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof OTPInput>;

export const SixDigitAuthenticator: Story = {
  render: () => {
    const [code, setCode] = useState("042");
    return (
      <FormField label="Authenticator code" helperText="Supports pasting and leading zeroes.">
        {(props) => <OTPInput {...props} length={6} value={code} onChange={setCode} />}
      </FormField>
    );
  },
};

export const InvalidAndCustomLength: Story = {
  render: () => {
    const [code, setCode] = useState("01");
    return (
      <FormField label="4-digit verification code" error="Code must be 4 digits.">
        {(props) => <OTPInput {...props} length={4} value={code} onChange={setCode} invalid />}
      </FormField>
    );
  },
};
