import { useState } from "react";
import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "../FormField";
import { FileInput, type FileUploadState } from "./FileInput";

const meta: Meta<typeof FileInput> = {
  title: "Components/Forms/FileInput",
  component: FileInput,
  tags: ["autodocs"],
};

export default meta;
type Story = StoryObj<typeof FileInput>;

export const States: Story = {
  render: () => {
    const [state, setState] = useState<FileUploadState>("failed");
    return (
      <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-16)", maxWidth: "28rem" }}>
        <FormField label="Player photograph" helperText="Accepted: JPEG or PNG.">
          {(props) => (
            <FileInput
              {...props}
              accept="image/png,image/jpeg"
              fileName="tunde-passport.jpg"
              uploadState={state}
              onRemove={() => setState("idle")}
              onRetry={() => setState("uploaded")}
            />
          )}
        </FormField>
        <FormField label="Uploading state">
          {(props) => <FileInput {...props} fileName="chidi-photo.png" uploadState="uploading" />}
        </FormField>
        <FormField label="Validation error" error="File exceeds 5 MB limit.">
          {(props) => <FileInput {...props} error="Select a smaller image file." />}
        </FormField>
      </div>
    );
  },
};
