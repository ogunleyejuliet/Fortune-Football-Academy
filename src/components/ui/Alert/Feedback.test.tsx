import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { ProgressBar } from "../ProgressBar";
import { Table } from "../Table";
import { Toast } from "../Toast";
import { Alert } from "./Alert";

describe("Data display and feedback", () => {
  it("renders accessible Table, Alert, and ProgressBar", () => {
    render(
      <>
        <Table
          caption="Roster"
          getRowKey={(r) => r.id}
          columns={[{ key: "name", header: "Player", render: (r) => r.name }]}
          rows={[{ id: "p1", name: "Tunde" }]}
        />
        <Alert tone="error" title="Failed" description="Retry safely." />
        <ProgressBar label="Onboarding" value={60} />
      </>,
    );
    expect(screen.getByRole("table", { name: "Roster" })).toBeInTheDocument();
    expect(screen.getByRole("alert")).toHaveTextContent("Failed");
    expect(screen.getByRole("progressbar", { name: "Onboarding" })).toHaveAttribute("aria-valuenow", "60");
  });

  it("calls Toast onDismiss when dismiss button is activated", async () => {
    const user = userEvent.setup();
    const onDismiss = vi.fn();
    render(<Toast title="Draft saved" description="Ready for review." onDismiss={onDismiss} />);
    await user.click(screen.getByRole("button", { name: "Dismiss notification" }));
    expect(onDismiss).toHaveBeenCalledTimes(1);
  });
});
