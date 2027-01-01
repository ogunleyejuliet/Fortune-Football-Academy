import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { CalendarBlank, CreditCard, House, Question, Users } from "@phosphor-icons/react";
import { Container } from "../../layout/Container";
import { PageHeader } from "../../layout/PageHeader";
import { Stack } from "../../layout/Stack";
import { Button } from "../Button";
import { Breadcrumbs } from "../Breadcrumbs";
import { ChildSwitcher } from "../ChildSwitcher";
import { Pagination } from "../Pagination";
import { Sidebar } from "../Sidebar";
import { Tabs } from "../Tabs";
import { ThemeToggle, type ThemeMode } from "../ThemeToggle";
import { Topbar } from "../Topbar";
import { BottomNavigation } from "./BottomNavigation";

const meta: Meta<typeof BottomNavigation> = {
  title: "Components/Navigation/NavigationControls",
  component: BottomNavigation,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof BottomNavigation>;

const guardianNav = [
  { id: "home", label: "Home", icon: <House size={20} /> },
  { id: "schedule", label: "Sessions", icon: <CalendarBlank size={20} /> },
  { id: "payments", label: "Payments", icon: <CreditCard size={20} /> },
  { id: "help", label: "Ask FFA", icon: <Question size={20} /> },
];

export const DesktopShellAndControls: Story = {
  render: () => {
    const [active, setActive] = useState("home");
    const [page, setPage] = useState(1);
    const [theme, setTheme] = useState<ThemeMode>("light");
    const [childId, setChildId] = useState("c1");

    return (
      <Container size="md">
        <Stack gap={16}>
          <Topbar
            brand={<strong>Fortune Football Academy</strong>}
            actions={
              <div style={{ width: "10rem" }}>
                <ThemeToggle value={theme} onChange={setTheme} />
              </div>
            }
          />
          <PageHeader
            title="Guardian portal"
            description="Manage linked children, payments and schedules."
            breadcrumbs={
              <Breadcrumbs
                items={[
                  { label: "Home", href: "#home" },
                  { label: "Players", href: "#players" },
                  { label: "Tunde Adebayo" },
                ]}
              />
            }
            actions={<Button size="small">Renew membership</Button>}
          />
          <div style={{ maxWidth: "20rem" }}>
            <ChildSwitcher
              selectedChildId={childId}
              onSelectChild={setChildId}
              childrenList={[
                { id: "c1", name: "Tunde Adebayo", programme: "Foundation" },
                { id: "c2", name: "Kemi Adebayo", programme: "TDP" },
              ]}
            />
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-16)" }}>
            <Sidebar
              items={guardianNav.map((n) => ({
                ...n,
                active: active === n.id,
                onSelect: () => setActive(n.id),
              }))}
            />
            <div style={{ flex: "1 1 280px" }}>
              <Tabs
                items={[
                  { value: "overview", label: "Overview", content: <p>Active coverage summary.</p> },
                  { value: "invoices", label: "Invoices", content: <p>7-day membership invoices.</p> },
                  { value: "attendance", label: "Attendance", content: <p>Assigned session history.</p> },
                ]}
              />
            </div>
          </div>
          <Pagination currentPage={page} totalPages={4} onPageChange={setPage} />
        </Stack>
      </Container>
    );
  },
};

export const MobileBottomNavigationAlternative: Story = {
  render: () => {
    const [active, setActive] = useState("home");
    return (
      <div style={{ maxWidth: "375px", border: "1px solid var(--color-outline-variant)" }}>
        <div style={{ padding: "var(--spacing-16)" }}>
          <p style={{ margin: 0 }}>
            <strong>Option A (Q205 unresolved):</strong> Bottom navigation bar for mobile guardian portal.
          </p>
        </div>
        <BottomNavigation
          items={guardianNav.map((n) => ({
            ...n,
            active: active === n.id,
            onSelect: () => setActive(n.id),
          }))}
        />
      </div>
    );
  },
};

export const StaffSidebar: Story = {
  render: () => (
    <Sidebar
      aria-label="Staff navigation"
      items={[
        { id: "admissions", label: "Admissions", icon: <Users size={20} />, active: true },
        { id: "payments", label: "Payments", icon: <CreditCard size={20} /> },
      ]}
    />
  ),
};
