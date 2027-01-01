import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "../../ui/Button";
import { PaymentSummary } from "./PaymentSummary";
import { ReceiptSummary } from "../ReceiptSummary/ReceiptSummary";

const meta: Meta<typeof PaymentSummary> = {
  title: "Patterns/Payments/Overview",
  component: PaymentSummary,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof PaymentSummary>;

export const PaymentPatterns: Story = {
  render: () => (
    <div style={{ display: "grid", gap: "var(--spacing-16)", maxWidth: "36rem" }}>
      <PaymentSummary
        payerName="Adebayo Family (Synthetic)"
        statusLabel="Ready for Paystack"
        lines={[
          { childName: "Tunde Adebayo", description: "Foundation monthly renewal", amountDueNow: "₦25,000" },
          {
            childName: "Kemi Adebayo",
            description: "TDP instalment 1 of 3",
            amountDueNow: "₦35,000",
            futureAmount: "₦70,000",
          },
        ]}
        totalDueNow="₦60,000"
        action={<Button>Pay with Paystack</Button>}
      />
      <ReceiptSummary
        receiptRef="RCP-2027-0014"
        paidAt="01 Jan 2027, 14:20 WAT"
        method="Paystack"
        childrenCovered="Tunde Adebayo, Kemi Adebayo"
        totalPaid="₦60,000"
      />
    </div>
  ),
};
