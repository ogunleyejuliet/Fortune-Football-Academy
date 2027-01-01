import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Button } from "../Button";
import { Drawer } from "../Drawer";
import { DropdownMenu } from "../DropdownMenu";
import { Modal } from "../Modal";
import { Tooltip } from "../Tooltip";
import { ConfirmationDialog } from "./ConfirmationDialog";

describe("Overlay components", () => {
  it("opens Modal, moves focus inside dialog, and closes on Escape", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Modal</Button>
          <Modal open={open} onOpenChange={setOpen} title="Preview">
            <p>Allocation details</p>
          </Modal>
        </>
      );
    }
    render(<Harness />);
    const trigger = screen.getByRole("button", { name: "Open Modal" });
    await user.click(trigger);
    const dialog = screen.getByRole("dialog", { name: "Preview" });
    expect(dialog).toBeInTheDocument();
    expect(dialog.contains(document.activeElement)).toBe(true);
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Preview" })).not.toBeInTheDocument();
  });

  it("opens Drawer and closes on Escape", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [open, setOpen] = useState(false);
      return (
        <>
          <Button onClick={() => setOpen(true)}>Open Drawer</Button>
          <Drawer open={open} onOpenChange={setOpen} title="Menu">
            <p>Items</p>
          </Drawer>
        </>
      );
    }
    render(<Harness />);
    await user.click(screen.getByRole("button", { name: "Open Drawer" }));
    expect(screen.getByRole("dialog", { name: "Menu" })).toBeInTheDocument();
    await user.keyboard("{Escape}");
    expect(screen.queryByRole("dialog", { name: "Menu" })).not.toBeInTheDocument();
  });

  it("ConfirmationDialog cancellation does not trigger onConfirm", async () => {
    const user = userEvent.setup();
    const onConfirm = vi.fn();
    const onOpenChange = vi.fn();
    render(
      <ConfirmationDialog
        open
        onOpenChange={onOpenChange}
        title="Confirm action"
        description="This action affects one session."
        confirmLabel="Proceed"
        destructive
        onConfirm={onConfirm}
      />,
    );
    await user.click(screen.getByRole("button", { name: "Cancel" }));
    expect(onConfirm).not.toHaveBeenCalled();
    expect(onOpenChange).toHaveBeenCalledWith(false);
  });

  it("DropdownMenu supports keyboard opening and item selection", async () => {
    const user = userEvent.setup();
    const onSelect = vi.fn();
    render(
      <DropdownMenu
        trigger={<Button>Actions</Button>}
        items={[{ id: "view", label: "View receipt", onSelect }]}
      />,
    );
    const menuTrigger = screen.getByRole("button", { name: "Actions" });
    menuTrigger.focus();
    await user.keyboard("{Enter}");
    const item = await screen.findByRole("menuitem", { name: "View receipt" });
    await user.click(item);
    expect(onSelect).toHaveBeenCalledTimes(1);
  });

  it("Tooltip opens on keyboard Tab focus", async () => {
    const user = userEvent.setup();
    render(
      <Tooltip content="Receipt info">
        <Button>Info</Button>
      </Tooltip>,
    );
    await user.tab();
    expect(screen.getByRole("button", { name: "Info" })).toHaveFocus();
    expect(await screen.findByRole("tooltip")).toHaveTextContent("Receipt info");
  });
});
