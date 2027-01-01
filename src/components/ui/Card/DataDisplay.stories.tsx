import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Accordion } from "../Accordion";
import { Avatar } from "../Avatar";
import { Badge } from "../Badge";
import { Card } from "../Card";
import { DescriptionList } from "../DescriptionList";
import { Divider } from "../Divider";
import { Table } from "../Table";

const meta: Meta<typeof Card> = {
  title: "Components/Data Display/Overview",
  component: Card,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Card>;

export const AllDataDisplay: Story = {
  render: () => (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-24)" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-8)", alignItems: "center" }}>
        <Avatar name="Tunde Adebayo" size="sm" />
        <Avatar name="Kemi Adebayo" size="md" />
        <Badge tone="neutral">Pending</Badge>
        <Badge tone="info">Foundation</Badge>
        <Badge tone="success">Active</Badge>
        <Badge tone="warning">Expiring soon</Badge>
        <Badge tone="error">Denied</Badge>
      </div>
      <Card elevation="raised">
        <DescriptionList
          items={[
            { term: "Player", description: "Tunde Adebayo" },
            { term: "Programme", description: "Foundation" },
            { term: "Coverage ends", description: "28 Jan 2027" },
          ]}
        />
        <Divider />
        <Table
          caption="Assigned training roster"
          getRowKey={(r) => r.id}
          columns={[
            { key: "name", header: "Player", render: (r) => r.name },
            { key: "status", header: "Status", render: (r) => <Badge tone="success">{r.status}</Badge> },
          ]}
          rows={[
            { id: "1", name: "Tunde Adebayo", status: "Checked in" },
            { id: "2", name: "Chidi Okafor", status: "Expected" },
          ]}
        />
      </Card>
      <Accordion
        items={[
          {
            value: "q1",
            title: "How are sibling payments allocated?",
            content: "One Paystack checkout settles separate per-child invoices and preserves each renewal date.",
          },
        ]}
      />
    </div>
  ),
};
