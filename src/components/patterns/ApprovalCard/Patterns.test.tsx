import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../../ui/Button";
import { PaymentSummary } from "../PaymentSummary/PaymentSummary";
import { ApprovalCard } from "./ApprovalCard";

describe("FFA pattern compositions", () => {
  it("renders PaymentSummary with separate due-now and future amounts", () => {
    render(
      <PaymentSummary
        payerName="Adebayo Family"
        statusLabel="Ready"
        lines={[
          { childName: "Tunde", description: "Foundation", amountDueNow: "₦25,000" },
          { childName: "Kemi", description: "TDP", amountDueNow: "₦35,000", futureAmount: "₦70,000" },
        ]}
        totalDueNow="₦60,000"
      />,
    );
    expect(screen.getByText("Total due now")).toBeInTheDocument();
    expect(screen.getByText("₦60,000")).toBeInTheDocument();
    expect(screen.getByText(/Future instalments: ₦70,000/)).toBeInTheDocument();
  });

  it("keeps ApprovalCard approve and reject callbacks independent and respects disabled actions", async () => {
    const user = userEvent.setup();
    const onApprove = vi.fn();
    const onReject = vi.fn();
    const { rerender } = render(
      <ApprovalCard
        proposalId="PRP-01"
        actionSummary="Send reminder"
        requester="Admin A"
        target="Tunde Adebayo"
        recipients="1 masked guardian"
        expiresAt="17:15 WAT"
        statusLabel="Awaiting review"
        actions={
          <>
            <Button onClick={onApprove}>Approve</Button>
            <Button variant="destructive" onClick={onReject}>Reject</Button>
          </>
        }
      />,
    );

    await user.click(screen.getByRole("button", { name: "Approve" }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(onReject).not.toHaveBeenCalled();

    await user.click(screen.getByRole("button", { name: "Reject" }));
    expect(onReject).toHaveBeenCalledTimes(1);

    rerender(
      <ApprovalCard
        proposalId="PRP-01"
        actionSummary="Send reminder"
        requester="Admin A"
        target="Tunde Adebayo"
        recipients="1 masked guardian"
        expiresAt="17:15 WAT"
        statusLabel="Expired"
        actions={
          <>
            <Button disabled onClick={onApprove}>Approve</Button>
            <Button disabled variant="destructive" onClick={onReject}>Reject</Button>
          </>
        }
      />,
    );

    await user.click(screen.getByRole("button", { name: "Approve" }));
    await user.click(screen.getByRole("button", { name: "Reject" }));
    expect(onApprove).toHaveBeenCalledTimes(1);
    expect(onReject).toHaveBeenCalledTimes(1);
  });
});
