import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Breadcrumbs } from "../Breadcrumbs";
import { ChildSwitcher } from "../ChildSwitcher";
import { Pagination } from "../Pagination";
import { Tabs } from "../Tabs";
import { ThemeToggle } from "../ThemeToggle";
import { Sidebar } from "./Sidebar";

describe("Navigation components", () => {
  it("marks current page in Breadcrumbs and Sidebar", () => {
    render(
      <>
        <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Memberships" }]} />
        <Sidebar
          items={[
            { id: "a", label: "Overview", active: true },
            { id: "b", label: "Invoices", active: false },
          ]}
        />
      </>,
    );
    expect(screen.getByText("Memberships")).toHaveAttribute("aria-current", "page");
    expect(screen.getByRole("button", { name: "Overview" })).toHaveAttribute("aria-current", "page");
  });

  it("supports Tabs keyboard arrow navigation and Pagination callbacks", async () => {
    const user = userEvent.setup();
    const onPageChange = vi.fn();
    render(
      <>
        <Tabs
          items={[
            { value: "one", label: "First", content: <div>Panel One</div> },
            { value: "two", label: "Second", content: <div>Panel Two</div> },
          ]}
        />
        <Pagination currentPage={2} totalPages={3} onPageChange={onPageChange} />
      </>,
    );
    const firstTab = screen.getByRole("tab", { name: "First" });
    firstTab.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByText("Panel Two")).toBeVisible();
    await user.click(screen.getByRole("button", { name: "Next" }));
    expect(onPageChange).toHaveBeenCalledWith(3);
  });

  it("updates ChildSwitcher and ThemeToggle selections", async () => {
    const user = userEvent.setup();
    const onSelectChild = vi.fn();
    const onThemeChange = vi.fn();
    render(
      <>
        <ChildSwitcher
          selectedChildId="c1"
          onSelectChild={onSelectChild}
          childrenList={[
            { id: "c1", name: "Tunde", programme: "Foundation" },
            { id: "c2", name: "Kemi", programme: "TDP" },
          ]}
        />
        <ThemeToggle value="light" onChange={onThemeChange} />
      </>,
    );

    await user.click(screen.getByRole("combobox", { name: "Select child" }));
    await user.click(await screen.findByRole("option", { name: "Kemi (TDP)" }));
    expect(onSelectChild).toHaveBeenCalledWith("c2");

    await user.click(screen.getByRole("combobox", { name: "Theme preference" }));
    await user.click(await screen.findByRole("option", { name: "Dark" }));
    expect(onThemeChange).toHaveBeenCalledWith("dark");
  });
});
