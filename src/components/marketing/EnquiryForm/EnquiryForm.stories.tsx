import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { EnquiryForm } from "./EnquiryForm";

const meta: Meta<typeof EnquiryForm> = {
  title: "Patterns/Memberships/EnquiryForm",
  component: EnquiryForm,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof EnquiryForm>;

export const PreviewDefault: Story = {};

export const PrefilledFeesTopic: Story = {
  args: {
    initialProgramme: "tdp",
    initialTopic: "fees",
  },
};

export const LoadingState: Story = {
  args: {
    storybookState: "loading",
  },
};

export const SubmissionErrorWithRetry: Story = {
  args: {
    storybookState: "error",
  },
};

export const ConfirmedStateW09: Story = {
  args: {
    storybookState: "confirmed",
  },
};
