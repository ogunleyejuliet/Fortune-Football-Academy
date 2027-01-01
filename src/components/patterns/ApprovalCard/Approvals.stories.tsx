import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../../ui/Button";
import { ApprovalCard } from "./ApprovalCard";

const meta: Meta<typeof ApprovalCard> = {
  title: "Patterns/Approvals/Overview",
  component: ApprovalCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof ApprovalCard>;

export const ApprovalPatterns: Story = {
  render: () => (
    <div style={{ maxWidth: "40rem" }}>
      <ApprovalCard
        proposalId="PRP-2027-008"
        actionSummary="Cancel Saturday U10 Session"
        requester="Admin User (Synthetic)"
        target="Foundation U10 · 02 Jan 2027 08:30 WAT"
        recipients="12 verified guardians"
        expiresAt="01 Jan 2027, 17:15 WAT"
        statusLabel="Awaiting review"
        actions={
          <>
            <Button size="small" variant="primary">Approve</Button>
            <Button size="small" variant="outlined">Return</Button>
            <Button size="small" variant="destructive">Reject</Button>
          </>
        }
      />
    </div>
  ),
};
