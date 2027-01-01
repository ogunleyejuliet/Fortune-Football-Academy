import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { QRCard } from "./QRCard";
import { TrainingSessionCard } from "../TrainingSessionCard/TrainingSessionCard";

const meta: Meta<typeof QRCard> = {
  title: "Patterns/Attendance/Overview",
  component: QRCard,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof QRCard>;

export const AttendancePatterns: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--spacing-16)", maxWidth: "36rem" }}>
      <TrainingSessionCard
        groupName="Foundation U10 · Saturday"
        dateTime="Sat 02 Jan 2027 · 08:30–10:00 WAT"
        venue="Surulere Pitch A, Lagos"
        coachName="Coach Ibrahim (Synthetic)"
        eligibilityLabel="Eligible"
      />
      <QRCard
        playerName="Tunde Adebayo"
        playerId="FFA-PL-0104"
        academyContact="academy@example.com"
        credentialStatus="Active"
      />
    </div>
  ),
};
