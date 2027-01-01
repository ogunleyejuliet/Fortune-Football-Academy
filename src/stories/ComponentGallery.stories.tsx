import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import {
  Bell,
  CalendarBlank,
  CreditCard,
  DotsThreeVertical,
  FolderOpen,
  House,
  MagnifyingGlass,
  Plus,
  Question,
  Trash,
} from "@phosphor-icons/react";
import { Container } from "../components/layout/Container";
import { Grid } from "../components/layout/Grid";
import { PageHeader } from "../components/layout/PageHeader";
import { SectionHeader } from "../components/layout/SectionHeader";
import { Stack } from "../components/layout/Stack";
import { Accordion } from "../components/ui/Accordion";
import { Alert } from "../components/ui/Alert";
import { Avatar } from "../components/ui/Avatar";
import { Badge } from "../components/ui/Badge";
import { BottomNavigation } from "../components/ui/BottomNavigation";
import { Breadcrumbs } from "../components/ui/Breadcrumbs";
import { Button } from "../components/ui/Button";
import { Card } from "../components/ui/Card";
import { Checkbox } from "../components/ui/Checkbox";
import { ChildSwitcher } from "../components/ui/ChildSwitcher";
import { ConfirmationDialog } from "../components/ui/ConfirmationDialog";
import { DescriptionList } from "../components/ui/DescriptionList";
import { Divider } from "../components/ui/Divider";
import { Drawer } from "../components/ui/Drawer";
import { DropdownMenu } from "../components/ui/DropdownMenu";
import { EmptyState } from "../components/ui/EmptyState";
import { Fieldset } from "../components/ui/Fieldset";
import { FileInput, type FileUploadState } from "../components/ui/FileInput";
import { FormField } from "../components/ui/FormField";
import { IconButton } from "../components/ui/IconButton";
import { Input } from "../components/ui/Input";
import { Modal } from "../components/ui/Modal";
import { OTPInput } from "../components/ui/OTPInput";
import { Pagination } from "../components/ui/Pagination";
import { PasswordInput } from "../components/ui/PasswordInput";
import { ProgressBar } from "../components/ui/ProgressBar";
import { RadioGroup } from "../components/ui/RadioGroup";
import { Select } from "../components/ui/Select";
import { Sidebar } from "../components/ui/Sidebar";
import { Skeleton } from "../components/ui/Skeleton";
import { Spinner } from "../components/ui/Spinner";
import { Switch } from "../components/ui/Switch";
import { Table } from "../components/ui/Table";
import { Tabs } from "../components/ui/Tabs";
import { TextLink } from "../components/ui/TextLink";
import { Textarea } from "../components/ui/Textarea";
import { ThemeToggle, type ThemeMode } from "../components/ui/ThemeToggle";
import { Toast } from "../components/ui/Toast";
import { Tooltip } from "../components/ui/Tooltip";
import { Topbar } from "../components/ui/Topbar";
import { ApprovalCard } from "../components/patterns/ApprovalCard/ApprovalCard";
import { ChatMessage } from "../components/patterns/ChatMessage/ChatMessage";
import { CitationCard } from "../components/patterns/CitationCard/CitationCard";
import { MembershipCard } from "../components/patterns/MembershipCard/MembershipCard";
import { NotificationItem } from "../components/patterns/NotificationItem/NotificationItem";
import { PaymentSummary } from "../components/patterns/PaymentSummary/PaymentSummary";
import { PlayerCard } from "../components/patterns/PlayerCard/PlayerCard";
import { ProgrammeCard } from "../components/patterns/ProgrammeCard/ProgrammeCard";
import { QRCard } from "../components/patterns/QRCard/QRCard";
import { ReceiptSummary } from "../components/patterns/ReceiptSummary/ReceiptSummary";
import { SuggestedPrompt } from "../components/patterns/SuggestedPrompt/SuggestedPrompt";
import { TrainingSessionCard } from "../components/patterns/TrainingSessionCard/TrainingSessionCard";

function ComponentGalleryCanvas() {
  const [otp, setOtp] = useState("042");
  const [fileState, setFileState] = useState<FileUploadState>("failed");
  const [navId, setNavId] = useState("home");
  const [page, setPage] = useState(1);
  const [themeMode, setThemeMode] = useState<ThemeMode>("light");
  const [childId, setChildId] = useState("c1");
  const [modalOpen, setModalOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: <House size={20} /> },
    { id: "sessions", label: "Sessions", icon: <CalendarBlank size={20} /> },
    { id: "payments", label: "Payments", icon: <CreditCard size={20} /> },
    { id: "help", label: "Ask FFA", icon: <Question size={20} /> },
  ];

  return (
    <Container size="lg">
      <Stack gap={32}>
        <PageHeader
          title="FFA Component Gallery"
          description="Consolidated design review board for all reusable UI primitives, layout, navigation, overlays, and synthetic FFA patterns."
        />

        <nav aria-label="Gallery sections">
          <Stack direction="horizontal" gap={12} wrap>
            <TextLink href="#actions">Actions</TextLink>
            <TextLink href="#forms">Forms</TextLink>
            <TextLink href="#navigation">Navigation</TextLink>
            <TextLink href="#data-display">Data Display</TextLink>
            <TextLink href="#feedback">Feedback</TextLink>
            <TextLink href="#overlays">Overlays</TextLink>
            <TextLink href="#ffa-patterns">FFA Patterns</TextLink>
          </Stack>
        </nav>

        <section id="actions">
          <Stack gap={16}>
            <SectionHeader title="Actions" description="Button variants, sizes, loading, IconButton, TextLink, ThemeToggle." />
            <Stack direction="horizontal" gap={12} wrap align="center">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="outlined">Outlined</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive" leadingIcon={<Trash size={20} />}>Destructive</Button>
              <Button disabled>Disabled</Button>
              <Button loading loadingText="Submitting...">Loading</Button>
            </Stack>
            <Stack direction="horizontal" gap={12} wrap align="center">
              <Button size="small" leadingIcon={<Plus size={16} />}>Small (44px)</Button>
              <Button size="medium" leadingIcon={<Plus size={20} />}>Medium (48px)</Button>
              <Button size="large" leadingIcon={<Plus size={24} />}>Large (56px)</Button>
              <IconButton aria-label="Notifications" icon={<Bell size={20} />} variant="outlined" />
              <TextLink href="#ffa-patterns">Jump to FFA patterns</TextLink>
              <div style={{ width: "10rem" }}>
                <ThemeToggle value={themeMode} onChange={setThemeMode} />
              </div>
            </Stack>
          </Stack>
        </section>

        <Divider />

        <section id="forms">
          <Stack gap={16}>
            <SectionHeader title="Forms" description="Inputs, selection controls, OTP, FileInput, and FormField validation states." />
            <Grid gap={16} minColumnWidth="280px">
              <Fieldset legend="Text & Security">
                <FormField label="Guardian email" required helperText="Receipts are sent here.">
                  {(props) => <Input {...props} type="email" placeholder="adebayo@example.com" />}
                </FormField>
                <FormField label="Search" >
                  {(props) => <Input {...props} type="search" leadingIcon={<MagnifyingGlass size={16} />} placeholder="Search players" />}
                </FormField>
                <FormField label="Phone" error="Enter a valid phone number.">
                  {(props) => <Input {...props} invalid defaultValue="080" />}
                </FormField>
                <FormField label="Password">
                  {(props) => <PasswordInput {...props} defaultValue="example-secret" />}
                </FormField>
                <FormField label="Authenticator code (6 digits)">
                  {(props) => <OTPInput {...props} length={6} value={otp} onChange={setOtp} />}
                </FormField>
              </Fieldset>

              <Fieldset legend="Choices & Upload">
                <FormField label="Programme interest">
                  {(props) => (
                    <Select
                      {...props}
                      defaultValue="foundation"
                      options={[
                        { value: "foundation", label: "Foundation" },
                        { value: "tdp", label: "Talent Development Programme" },
                      ]}
                    />
                  )}
                </FormField>
                <FormField label="Notes">
                  {(props) => <Textarea {...props} placeholder="Optional enquiry message" />}
                </FormField>
                <RadioGroup
                  aria-label="Billing option"
                  defaultValue="monthly"
                  options={[
                    { value: "monthly", label: "Monthly coverage" },
                    { value: "instalment", label: "TDP instalment" },
                  ]}
                />
                <Checkbox label="Confirm guardian consent" defaultChecked />
                <Switch label="Flag payment for finance review" />
                <FormField label="Player photograph">
                  {(props) => (
                    <FileInput
                      {...props}
                      accept="image/jpeg,image/png"
                      fileName="tunde-photo.jpg"
                      uploadState={fileState}
                      onRemove={() => setFileState("idle")}
                      onRetry={() => setFileState("uploaded")}
                    />
                  )}
                </FormField>
              </Fieldset>
            </Grid>
          </Stack>
        </section>

        <Divider />

        <section id="navigation">
          <Stack gap={16}>
            <SectionHeader title="Navigation" description="Desktop shell + separate Q205 mobile navigation alternatives." />
            <Topbar
              brand={<strong>Fortune Football Academy</strong>}
              actions={
                <div style={{ width: "14rem" }}>
                  <ChildSwitcher
                    selectedChildId={childId}
                    onSelectChild={setChildId}
                    childrenList={[
                      { id: "c1", name: "Tunde Adebayo", programme: "Foundation" },
                      { id: "c2", name: "Kemi Adebayo", programme: "TDP" },
                    ]}
                  />
                </div>
              }
            />
            <Breadcrumbs items={[{ label: "Home", href: "#actions" }, { label: "Guardian Portal" }]} />
            <Stack direction="horizontal" gap={16} wrap>
              <Sidebar
                items={navItems.map((n) => ({
                  ...n,
                  active: navId === n.id,
                  onSelect: () => setNavId(n.id),
                }))}
              />
              <div style={{ flex: "1 1 260px" }}>
                <Tabs
                  items={[
                    { value: "overview", label: "Overview", content: <p>Active membership overview.</p> },
                    { value: "invoices", label: "Invoices", content: <p>7-day invoices.</p> },
                  ]}
                />
              </div>
            </Stack>
            <Pagination currentPage={page} totalPages={4} onPageChange={setPage} />

            <Grid gap={16} minColumnWidth="300px">
              <Card>
                <strong>Q205 Option A · Bottom Navigation</strong>
                <BottomNavigation
                  items={navItems.map((n) => ({
                    ...n,
                    active: navId === n.id,
                    onSelect: () => setNavId(n.id),
                  }))}
                />
              </Card>
              <Card>
                <strong>Q205 Option B · Mobile Navigation Drawer</strong>
                <Topbar
                  brand={<span>FFA Mobile</span>}
                  onMenuClick={() => setMobileDrawerOpen(true)}
                  menuLabel="Open mobile drawer preview"
                />
              </Card>
            </Grid>
          </Stack>
        </section>

        <Divider />

        <section id="data-display">
          <Stack gap={16}>
            <SectionHeader title="Data Display" />
            <Stack direction="horizontal" gap={8} wrap align="center">
              <Avatar name="Tunde Adebayo" />
              <Badge tone="neutral">Pending</Badge>
              <Badge tone="info">Foundation</Badge>
              <Badge tone="success">Active</Badge>
              <Badge tone="warning">Expiring soon</Badge>
              <Badge tone="error">Denied</Badge>
            </Stack>
            <Table
              caption="Assigned session roster"
              getRowKey={(r) => r.id}
              columns={[
                { key: "name", header: "Player", render: (r) => r.name },
                { key: "group", header: "Group", render: (r) => r.group },
                { key: "status", header: "Status", render: (r) => <Badge tone="success">{r.status}</Badge> },
              ]}
              rows={[
                { id: "1", name: "Tunde Adebayo", group: "Foundation U10", status: "Checked in" },
                { id: "2", name: "Chidi Okafor", group: "Foundation U10", status: "Expected" },
              ]}
            />
            <Accordion
              items={[
                {
                  value: "faq-1",
                  title: "How are sibling payments allocated?",
                  content: "One Paystack checkout settles separate per-child invoices.",
                },
              ]}
            />
          </Stack>
        </section>

        <Divider />

        <section id="feedback">
          <Stack gap={16}>
            <SectionHeader title="Feedback" />
            <Grid gap={16} minColumnWidth="280px">
              <Alert tone="info" title="Placement pending" description="Coverage active while group is assigned." />
              <Alert tone="success" title="Payment confirmed" description="Receipt RCP-2027-0014 issued." />
              <Alert tone="warning" title="Expiring in 3 days" description="Renew early to keep paid days." />
              <Alert tone="error" title="Outcome unknown" description="Check status before retrying." />
            </Grid>
            <Toast title="Reminder draft saved" description="Ready for independent review." onDismiss={() => {}} />
            <ProgressBar label="Onboarding completion" value={75} />
            <Stack direction="horizontal" gap={16} align="center" wrap>
              <Spinner label="Checking Paystack..." />
              <div style={{ width: "12rem" }}>
                <Skeleton height="var(--spacing-24)" />
              </div>
            </Stack>
            <EmptyState
              icon={<FolderOpen size={28} />}
              title="No pending proposals"
              description="Assigned MCP proposals awaiting review appear here."
              action={<Button size="small">Refresh</Button>}
            />
          </Stack>
        </section>

        <Divider />

        <section id="overlays">
          <Stack gap={16}>
            <SectionHeader title="Overlays" description="Working interactive triggers for Modal, ConfirmationDialog, Drawer, DropdownMenu, and Tooltip." />
            <Stack direction="horizontal" gap={12} wrap align="center">
              <Button onClick={() => setModalOpen(true)}>Open Modal</Button>
              <Button variant="destructive" onClick={() => setConfirmOpen(true)}>Open ConfirmationDialog</Button>
              <Button variant="outlined" onClick={() => setDrawerOpen(true)}>Open Drawer</Button>
              <DropdownMenu
                trigger={<IconButton aria-label="Row actions" icon={<DotsThreeVertical size={20} />} variant="outlined" />}
                items={[
                  { id: "view", label: "View receipt", onSelect: () => {} },
                  { id: "discard", label: "Discard draft", destructive: true, onSelect: () => {} },
                ]}
              />
              <Tooltip content="Opens payment allocation details">
                <Button variant="ghost">Focus or hover for tooltip</Button>
              </Tooltip>
            </Stack>
          </Stack>
        </section>

        <Divider />

        <section id="ffa-patterns">
          <Stack gap={16}>
            <SectionHeader title="FFA Patterns (Synthetic Fixtures)" />
            <Grid gap={16} minColumnWidth="300px">
              <PlayerCard
                name="Tunde Adebayo"
                playerRef="FFA-PL-0104"
                programme="Foundation"
                groupName="Saturday U10"
                statusLabel="Active"
              />
              <MembershipCard
                playerName="Kemi Adebayo"
                planName="TDP"
                statusLabel="Expiring in 3 days"
                statusTone="warning"
                coverageDates="05 Dec 2026 – 04 Jan 2027"
                nextRenewal="05 Jan 2027"
              />
              <ProgrammeCard
                title="Foundation"
                eligibility="Open admission"
                priceLabel="₦20,000 registration"
                summary="Youth football development for all abilities."
                highlights={["Assigned weekly group", "QR attendance card"]}
              />
              <PaymentSummary
                payerName="Adebayo Family"
                statusLabel="Ready"
                lines={[
                  { childName: "Tunde", description: "Foundation", amountDueNow: "₦25,000" },
                  { childName: "Kemi", description: "TDP 1/3", amountDueNow: "₦35,000", futureAmount: "₦70,000" },
                ]}
                totalDueNow="₦60,000"
              />
              <ReceiptSummary
                receiptRef="RCP-2027-0014"
                paidAt="01 Jan 2027, 14:20 WAT"
                method="Paystack"
                childrenCovered="Tunde Adebayo, Kemi Adebayo"
                totalPaid="₦60,000"
              />
              <TrainingSessionCard
                groupName="Foundation U10 · Saturday"
                dateTime="Sat 02 Jan 2027 · 08:30 WAT"
                venue="Surulere Pitch A, Lagos"
                coachName="Coach Ibrahim"
                eligibilityLabel="Eligible"
              />
              <QRCard
                playerName="Tunde Adebayo"
                playerId="FFA-PL-0104"
                academyContact="academy@example.com"
              />
              <NotificationItem
                category="Schedule"
                timestamp="01 Jan 2027 · 10:15 WAT"
                title="Placement confirmed for Tunde Adebayo."
                unread
              />
              <ApprovalCard
                proposalId="PRP-2027-008"
                actionSummary="Cancel Saturday U10 Session"
                requester="Admin User"
                target="Foundation U10 · 02 Jan 2027"
                recipients="12 verified guardians"
                expiresAt="17:15 WAT"
                statusLabel="Awaiting review"
                actions={
                  <>
                    <Button size="small">Approve</Button>
                    <Button size="small" variant="destructive">Reject</Button>
                  </>
                }
              />
              <Card>
                <SuggestedPrompt prompt="How does grace work?" onSelect={() => {}} />
                <ChatMessage
                  sender="Ask FFA"
                  timestamp="14:02 WAT"
                  message="Grace covers the next three assigned non-cancelled sessions."
                  citations={
                    <CitationCard
                      title="Grace Policy"
                      sourceRef="FFA-KB-012 v2"
                      excerpt="Three assigned non-cancelled sessions following expiry..."
                    />
                  }
                />
              </Card>
            </Grid>
          </Stack>
        </section>

        <Modal
          open={modalOpen}
          onOpenChange={setModalOpen}
          title="Payment allocation preview"
          footer={<Button onClick={() => setModalOpen(false)}>Close</Button>}
        >
          <DescriptionList
            items={[
              { term: "Payer", description: "Adebayo Family" },
              { term: "Total due now", description: "₦60,000" },
            ]}
          />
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
            items={navItems.map((n) => ({
              ...n,
              active: navId === n.id,
              onSelect: () => { setNavId(n.id); setDrawerOpen(false); },
            }))}
          />
        </Drawer>

        <Drawer open={mobileDrawerOpen} onOpenChange={setMobileDrawerOpen} title="Mobile Navigation">
          <Sidebar
            items={navItems.map((n) => ({
              ...n,
              active: navId === n.id,
              onSelect: () => { setNavId(n.id); setMobileDrawerOpen(false); },
            }))}
          />
        </Drawer>
      </Stack>
    </Container>
  );
}

const meta: Meta<typeof ComponentGalleryCanvas> = {
  title: "Component Gallery",
  component: ComponentGalleryCanvas,
};

export default meta;
type Story = StoryObj<typeof ComponentGalleryCanvas>;

export const AllComponents: Story = {};
