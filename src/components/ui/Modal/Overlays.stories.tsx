import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalendarBlank, CreditCard, DotsThreeVertical, House, Question } from "@phosphor-icons/react";
import { Button } from "../Button";
import { ConfirmationDialog } from "../ConfirmationDialog";
import { Drawer } from "../Drawer";
import { DropdownMenu } from "../DropdownMenu";
import { IconButton } from "../IconButton";
import { Sidebar } from "../Sidebar";
import { Tooltip } from "../Tooltip";
import { Topbar } from "../Topbar";
import { Modal } from "./Modal";

const meta: Meta<typeof Modal> = {
  title: "Components/Overlays/Overview",
  component: Modal,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Modal>;

export const InteractiveOverlays: Story = {
  render: () => {
    const [modalOpen, setModalOpen] = useState(false);
    const [confirmOpen, setConfirmOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    return (
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-12)", alignItems: "center" }}>
        <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
        <Button variant="destructive" onClick={() => setConfirmOpen(true)}>
          Open ConfirmationDialog
        </Button>
        <Button variant="outlined" onClick={() => setDrawerOpen(true)}>
          Open Drawer
        </Button>
        <DropdownMenu
          trigger={<IconButton aria-label="More actions" icon={<DotsThreeVertical size={20} />} variant="outlined" />}
          items={[
            { id: "view", label: "View receipt", onSelect: () => {} },
            { id: "discard", label: "Discard draft", destructive: true, onSelect: () => {} },
          ]}
        />
        <Tooltip content="Opens payment allocations">
          <Button variant="ghost">Hover or focus for tooltip</Button>
        </Tooltip>

        <Modal
          open={modalOpen}
          onOpenChange={setModalOpen}
          title="Payment allocation preview"
          description="Confirm payer, affected children and total before posting."
          footer={<Button onClick={() => setModalOpen(false)}>Close</Button>}
        >
          <p style={{ margin: 0 }}>Total due now: ₦20,000</p>
        </Modal>

        <ConfirmationDialog
          open={confirmOpen}
          onOpenChange={setConfirmOpen}
          title="Cancel training session?"
          description="Affected guardians will be notified once confirmed."
          confirmLabel="Confirm cancellation"
          destructive
          onConfirm={() => setConfirmOpen(false)}
        />

        <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} title="Navigation menu">
          <Sidebar
            items={[
              { id: "home", label: "Home", icon: <House size={20} />, active: true },
              { id: "sessions", label: "Sessions", icon: <CalendarBlank size={20} /> },
              { id: "payments", label: "Payments", icon: <CreditCard size={20} /> },
              { id: "help", label: "Ask FFA", icon: <Question size={20} /> },
            ]}
          />
        </Drawer>
      </div>
    );
  },
};

export const MobileDrawerNavigationAlternative: Story = {
  render: () => {
    const [open, setOpen] = useState(false);
    const [active, setActive] = useState("home");

    return (
      <div style={{ maxWidth: "375px", border: "1px solid var(--color-outline-variant)" }}>
        <Topbar
          brand={<strong>Fortune Football Academy</strong>}
          onMenuClick={() => setOpen(true)}
          menuLabel="Open mobile navigation drawer"
        />
        <div style={{ padding: "var(--spacing-16)" }}>
          <p style={{ margin: 0 }}>
            <strong>Option B (Q205 unresolved):</strong> Slide-over navigation drawer for mobile guardian portal.
          </p>
        </div>
        <Drawer open={open} onOpenChange={setOpen} title="Guardian portal">
          <Sidebar
            items={[
              { id: "home", label: "Home", icon: <House size={20} />, active: active === "home", onSelect: () => { setActive("home"); setOpen(false); } },
              { id: "sessions", label: "Sessions", icon: <CalendarBlank size={20} />, active: active === "sessions", onSelect: () => { setActive("sessions"); setOpen(false); } },
              { id: "payments", label: "Payments", icon: <CreditCard size={20} />, active: active === "payments", onSelect: () => { setActive("payments"); setOpen(false); } },
              { id: "help", label: "Ask FFA", icon: <Question size={20} />, active: active === "help", onSelect: () => { setActive("help"); setOpen(false); } },
            ]}
          />
        </Drawer>
      </div>
    );
  },
};
