import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Fieldset } from "../Fieldset";
import { FormField } from "../FormField";
import { Checkbox } from "../Checkbox";
import { RadioGroup } from "../RadioGroup";
import { Select } from "../Select";
import { Switch } from "../Switch";
import { Textarea } from "../Textarea";

const meta: Meta<typeof Select> = {
  title: "Components/Forms/SelectionAndStructure",
  component: Select,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof Select>;

export const AllControls: Story = {
  render: () => (
    <div style={{ maxWidth: "28rem", display: "flex", flexDirection: "column", gap: "var(--spacing-16)" }}>
      <Fieldset legend="Programme and preferences">
        <FormField label="Programme interest">
          {(props) => (
            <Select
              {...props}
              defaultValue="foundation"
              options={[
                { value: "foundation", label: "Foundation" },
                { value: "tdp", label: "Talent Development Programme (TDP)" },
                { value: "unsure", label: "Not sure yet" },
              ]}
            />
          )}
        </FormField>
        <FormField label="Enquiry note">
          {(props) => <Textarea {...props} placeholder="Share player age group or preferred days" />}
        </FormField>
        <RadioGroup
          aria-label="Billing option"
          defaultValue="monthly"
          options={[
            { value: "monthly", label: "Monthly coverage" },
            { value: "instalment", label: "Approved TDP instalment" },
          ]}
        />
        <Checkbox label="I confirm guardian consent for this registration" defaultChecked />
        <Switch label="Flag payment for finance review" />
      </Fieldset>
    </div>
  ),
};
