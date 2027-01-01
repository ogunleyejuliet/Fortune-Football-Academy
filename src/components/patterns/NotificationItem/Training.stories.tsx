import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../../ui/Button";
import { NotificationItem } from "./NotificationItem";

const meta: Meta<typeof NotificationItem> = {
  title: "Patterns/Training/Notifications",
  component: NotificationItem,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof NotificationItem>;

export const TrainingNotices: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--spacing-12)", maxWidth: "36rem" }}>
      <NotificationItem
        category="Schedule"
        timestamp="01 Jan 2027 · 10:15 WAT"
        title="Placement confirmed: Tunde Adebayo assigned to Foundation U10 Saturday."
        unread
        action={<Button size="small" variant="outlined">View session</Button>}
      />
    </div>
  ),
};
