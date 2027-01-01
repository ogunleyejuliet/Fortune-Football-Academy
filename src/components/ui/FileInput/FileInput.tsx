"use client";

import { useRef, type ChangeEvent } from "react";
import { ArrowClockwise, Trash, UploadSimple } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { Button } from "../Button";
import { IconButton } from "../IconButton";
import styles from "./FileInput.module.css";

export type FileUploadState = "idle" | "uploading" | "uploaded" | "failed";

export interface FileInputProps {
  id?: string;
  accept?: string;
  fileName?: string;
  disabled?: boolean;
  error?: string;
  uploadState?: FileUploadState;
  onFileSelect?: (file: File | null) => void;
  onRemove?: () => void;
  onRetry?: () => void;
  "aria-describedby"?: string;
}

export function FileInput({
  id,
  accept,
  fileName,
  disabled = false,
  error,
  uploadState = "idle",
  onFileSelect,
  onRemove,
  onRetry,
  "aria-describedby": ariaDescribedBy,
}: FileInputProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const isUploading = uploadState === "uploading";
  const isFailed = uploadState === "failed";

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    onFileSelect?.(file);
  };

  const handleRemove = () => {
    if (inputRef.current) inputRef.current.value = "";
    onRemove?.();
  };

  return (
    <div className={styles.container}>
      <div className={cn(styles.row, (error || isFailed) && styles.invalid)}>
        <input
          ref={inputRef}
          id={id}
          type="file"
          accept={accept}
          disabled={disabled || isUploading}
          aria-describedby={ariaDescribedBy}
          aria-invalid={Boolean(error || isFailed) || undefined}
          onChange={handleChange}
          className={styles.hiddenInput}
        />
        <Button
          variant="outlined"
          size="small"
          disabled={disabled}
          loading={isUploading}
          loadingText="Uploading..."
          leadingIcon={<UploadSimple size={16} />}
          onClick={() => inputRef.current?.click()}
        >
          {fileName ? "Replace file" : "Choose file"}
        </Button>

        <span className={styles.fileName}>{fileName ?? "No file selected"}</span>

        {fileName && !isUploading && (
          <IconButton
            size="small"
            variant="ghost"
            disabled={disabled}
            aria-label="Remove selected file"
            icon={<Trash size={16} />}
            onClick={handleRemove}
          />
        )}

        {isFailed && onRetry && (
          <Button
            variant="secondary"
            size="small"
            disabled={disabled}
            leadingIcon={<ArrowClockwise size={16} />}
            onClick={onRetry}
          >
            Retry upload
          </Button>
        )}
      </div>

      {isUploading && (
        <p role="status" className={styles.status}>
          Uploading photograph...
        </p>
      )}
      {isFailed && (
        <p role="alert" className={cn(styles.status, styles.failedText)}>
          Photograph upload failed. Your saved registration details are unaffected.
        </p>
      )}
      {error && (
        <p role="alert" className={cn(styles.status, styles.failedText)}>
          {error}
        </p>
      )}
    </div>
  );
}
