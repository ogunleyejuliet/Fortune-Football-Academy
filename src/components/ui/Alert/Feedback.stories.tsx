import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FolderOpen } from "@phosphor-icons/react";
import { Button } from "../Button";
import { EmptyState } from "../EmptyState";
import { ProgressBar } from "../ProgressBar";
import { Skeleton } from "../Skeleton";
import { Spinner } from "../Spinner";
import { Toast } from "../Toast";
import { Alert } from "./Alert";

const meta: Meta<typeof Alert> = {
  title: "Components/Feedback/Overview",
  component: Alert,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Alert>;

export const AllFeedback: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)", maxWidth: "36rem" }}>
      <Alert tone="info" title="Training schedule pending" description="Coverage is active; placement is in queue." />
      <Alert tone="success" title="Payment confirmed" description="Receipt RCP-2027-014 issued." />
      <Alert tone="warning" title="Membership expires in 3 days" description="Renew early to keep paid days." />
      <Alert tone="error" title="Outcome unknown" description="Check payment status before trying again." />
      <Toast title="Reminder draft saved" description="Ready for independent review." onDismiss={() => {}} />
      <ProgressBar label="Profile completion" value={75} />
      <Spinner label="Verifying Paystack status..." />
      <Skeleton height="var(--spacing-24)" />
      <EmptyState
        icon={<FolderOpen size={28} />}
        title="No pending approvals"
        description="Assigned MCP proposals awaiting your review will appear here."
        action={<Button size="small">Refresh queue</Button>}
      />
    </div>
  ),
};
