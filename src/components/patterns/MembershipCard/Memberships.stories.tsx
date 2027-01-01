import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../../ui/Button";
import { MembershipCard } from "./MembershipCard";
import { PlayerCard } from "../PlayerCard/PlayerCard";
import { ProgrammeCard } from "../ProgrammeCard/ProgrammeCard";

const meta: Meta<typeof MembershipCard> = {
  title: "Patterns/Memberships/Overview",
  component: MembershipCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof MembershipCard>;

export const MembershipPatterns: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--spacing-16)", maxWidth: "42rem" }}>
      <PlayerCard
        name="Tunde Adebayo"
        playerRef="FFA-PL-0104"
        programme="Foundation"
        groupName="Saturday U10 Morning"
        statusLabel="Active"
        action={<Button size="small">View player</Button>}
      />
      <MembershipCard
        playerName="Kemi Adebayo"
        planName="Talent Development Programme"
        statusLabel="Expiring in 3 days"
        statusTone="warning"
        coverageDates="05 Dec 2026 – 04 Jan 2027"
        nextRenewal="05 Jan 2027"
        action={<Button size="small">Renew membership</Button>}
      />
      <ProgrammeCard
        title="Foundation"
        eligibility="Open admission"
        priceLabel="₦20,000 registration"
        summary="Structured youth football development for all abilities."
        highlights={["Assigned weekly group", "Attendance QR identity", "Guardian portal access"]}
        action={<Button size="small">Enquire</Button>}
      />
    </div>
  ),
};
