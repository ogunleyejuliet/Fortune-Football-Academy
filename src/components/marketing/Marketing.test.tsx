import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { EnquiryForm } from "./EnquiryForm";
import { KitShowcase } from "./KitShowcase";
import { MarketingHeader } from "./MarketingHeader";
import { YellowLanyard } from "./YellowLanyard";

describe("Public website marketing components", () => {
  it("MarketingHeader opens The Academy dropdown and Sign in dialog without credentials", async () => {
    const user = userEvent.setup();
    render(<MarketingHeader />);

    const toggle = screen.getByRole("button", { name: /The Academy/i });
    await user.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("link", { name: "About us" })).toHaveAttribute("href", "/about");

    await user.click(screen.getByRole("button", { name: "Sign in" }));
    const dialog = await screen.findByRole("dialog", { name: "Sign in to Fortune" });
    expect(dialog).toHaveTextContent("The portal is unavailable in this preview.");
    expect(screen.queryByLabelText(/password/i)).not.toBeInTheDocument();
  });

  it("YellowLanyard toggles pause and play state", async () => {
    const user = userEvent.setup();
    render(<YellowLanyard />);
    const pauseBtn = screen.getByRole("button", { name: "Pause scrolling banner" });
    expect(pauseBtn).toHaveAttribute("aria-pressed", "false");
    await user.click(pauseBtn);
    expect(screen.getByRole("button", { name: "Play scrolling banner" })).toHaveAttribute("aria-pressed", "true");
  });

  it("KitShowcase updates active kit and live caption on button click and keyboard arrows", async () => {
    const user = userEvent.setup();
    render(<KitShowcase />);

    const awayBtn = screen.getByRole("button", { name: "Away" });
    await user.click(awayBtn);
    expect(awayBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByText(/Sunshine yellow takes the lead/)).toBeInTheDocument();

    const rail = screen.getByLabelText(/Kit lineup/i);
    rail.focus();
    await user.keyboard("{ArrowRight}");
    expect(screen.getByRole("button", { name: "Third" })).toHaveAttribute("aria-pressed", "true");
  });

  it("EnquiryForm validates required fields, prefills topic, and enters review preview", async () => {
    const user = userEvent.setup();
    render(<EnquiryForm initialProgramme="foundation" initialTopic="fees" />);

    expect(screen.queryByText("Preview only")).not.toBeInTheDocument();
    const messageBox = screen.getByLabelText("Message (optional)") as HTMLTextAreaElement;
    expect(messageBox.value).toContain("current membership fees");

    await user.click(screen.getByRole("button", { name: "Review enquiry" }));
    expect(screen.getByText("Enter your full name.")).toBeInTheDocument();

    await user.type(screen.getByLabelText(/Parent or guardian/), "Adebayo Family");
    await user.type(screen.getByLabelText(/Email address/), "adebayo@example.com");
    await user.type(screen.getByLabelText(/Phone number/), "+2348012345678");
    await user.click(screen.getByRole("button", { name: "Review enquiry" }));

    expect(screen.getByText("Review your enquiry. Nothing has been sent.")).toBeInTheDocument();
    expect(screen.getByText("Foundation")).toBeInTheDocument();
  });

  it.each(["fees", "visit"])("clears an edited %s enquiry without restoring its suggestion", async (topic) => {
    const user = userEvent.setup();
    render(<EnquiryForm initialProgramme="tdp" initialTopic={topic} />);
    const message = screen.getByLabelText("Message (optional)");
    expect(message).not.toHaveValue("");
    await user.clear(message);
    await user.type(message, "Please call me.");
    await user.type(screen.getByLabelText(/Parent or guardian/), "Test Guardian");
    await user.type(screen.getByLabelText(/Email address/), "guardian@example.com");
    await user.type(screen.getByLabelText(/Phone number/), "+2348012345678");
    await user.click(screen.getByRole("button", { name: "Review enquiry" }));
    await user.click(screen.getByRole("button", { name: "Edit details" }));
    expect(screen.getByLabelText("Message (optional)")).toHaveValue("Please call me.");
    await user.click(screen.getByRole("button", { name: "Review enquiry" }));
    await user.click(screen.getByRole("button", { name: "Clear form" }));
    for (const label of [/Parent or guardian/, /Email address/, /Phone number/, /Message/]) {
      expect(screen.getByLabelText(label)).toHaveValue("");
    }
    expect(screen.getByRole("combobox")).toHaveTextContent("Not sure yet");
  });
});
