import { useState } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import { Checkbox } from "../Checkbox";
import { FileInput } from "../FileInput";
import { FormField } from "../FormField";
import { Input } from "../Input";
import { OTPInput } from "../OTPInput";
import { PasswordInput } from "../PasswordInput";
import { RadioGroup } from "../RadioGroup";
import { Select } from "../Select";
import { Switch } from "../Switch";

describe("Form controls", () => {
  it("associates FormField label, helper text, and error with unique IDs across instances", () => {
    render(
      <>
        <FormField label="Guardian email" helperText="For receipts" error="Email is required">
          {(props) => <Input {...props} />}
        </FormField>
        <FormField label="Guardian phone" helperText="Lagos mobile">
          {(props) => <Input {...props} />}
        </FormField>
      </>,
    );
    const email = screen.getByLabelText("Guardian email");
    const phone = screen.getByLabelText("Guardian phone");
    expect(email.id).not.toBe(phone.id);
    expect(email).toHaveAttribute("aria-invalid", "true");
    expect(email).toHaveAccessibleDescription("For receipts Email is required");
    expect(phone).toHaveAccessibleDescription("Lagos mobile");
  });

  it("toggles PasswordInput visibility", async () => {
    const user = userEvent.setup();
    render(<PasswordInput aria-label="Password" defaultValue="secret" />);
    const input = screen.getByLabelText("Password");
    expect(input).toHaveAttribute("type", "password");
    await user.click(screen.getByRole("button", { name: "Show password" }));
    expect(input).toHaveAttribute("type", "text");
  });

  it("supports OTPInput paste, leading zeroes, backspace, and arrow navigation", async () => {
    const user = userEvent.setup();
    function Harness() {
      const [val, setVal] = useState("01");
      return <OTPInput length={4} value={val} onChange={setVal} />;
    }
    render(<Harness />);
    const inputs = screen.getAllByRole("textbox");
    expect(inputs).toHaveLength(4);
    expect(inputs[0]).toHaveValue("0");

    inputs[0].focus();
    await user.keyboard("{ArrowRight}");
    expect(inputs[1]).toHaveFocus();
    await user.keyboard("{ArrowLeft}");
    expect(inputs[0]).toHaveFocus();

    await user.paste("0942");
    expect(inputs[0]).toHaveValue("0");
    expect(inputs[3]).toHaveValue("2");

    inputs[3].focus();
    await user.keyboard("{Backspace}{Backspace}");
    expect(inputs[2]).toHaveFocus();
  });

  it("supports Select keyboard opening and selection", async () => {
    const user = userEvent.setup();
    const onValueChange = vi.fn();
    render(
      <Select
        aria-label="Programme"
        onValueChange={onValueChange}
        options={[
          { value: "foundation", label: "Foundation" },
          { value: "tdp", label: "TDP" },
        ]}
      />,
    );
    const trigger = screen.getByRole("combobox", { name: "Programme" });
    trigger.focus();
    await user.keyboard("{Enter}");
    const option = await screen.findByRole("option", { name: "TDP" });
    await user.click(option);
    expect(onValueChange).toHaveBeenCalledWith("tdp");
  });

  it("supports Checkbox, RadioGroup arrow navigation, and Switch interaction", async () => {
    const user = userEvent.setup();
    const onCheck = vi.fn();
    const onRadio = vi.fn();
    const onSwitch = vi.fn();

    render(
      <>
        <Checkbox label="Consent" onCheckedChange={onCheck} />
        <RadioGroup
          aria-label="Plan"
          defaultValue="monthly"
          onValueChange={onRadio}
          options={[
            { value: "monthly", label: "Monthly" },
            { value: "instalment", label: "Instalment" },
          ]}
        />
        <Switch label="Review flag" onCheckedChange={onSwitch} />
      </>,
    );

    await user.click(screen.getByRole("checkbox", { name: "Consent" }));
    expect(onCheck).toHaveBeenCalledWith(true);

    const monthly = screen.getByRole("radio", { name: "Monthly" });
    monthly.focus();
    await user.keyboard("{ArrowDown}");
    expect(onRadio).toHaveBeenCalledWith("instalment");

    const sw = screen.getByRole("switch", { name: "Review flag" });
    await user.click(sw);
    expect(onSwitch).toHaveBeenCalledWith(true);
    sw.focus();
    await user.keyboard(" ");
    expect(onSwitch).toHaveBeenCalledWith(false);
  });

  it("supports FileInput failed state, retry, and removal", async () => {
    const user = userEvent.setup();
    const onRetry = vi.fn();
    const onRemove = vi.fn();
    render(
      <FileInput
        fileName="player.jpg"
        uploadState="failed"
        onRetry={onRetry}
        onRemove={onRemove}
      />,
    );
    expect(screen.getByText("player.jpg")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Retry upload" }));
    expect(onRetry).toHaveBeenCalledTimes(1);
    await user.click(screen.getByRole("button", { name: "Remove selected file" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
