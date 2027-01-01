import { forwardRef, type TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./Textarea.module.css";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  invalid?: boolean;
  valid?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { invalid = false, valid = false, className, ...rest },
  ref,
) {
  const isInvalid = invalid || rest["aria-invalid"] === true;

  return (
    <textarea
      ref={ref}
      aria-invalid={isInvalid || undefined}
      className={cn(
        styles.textarea,
        isInvalid && styles.invalid,
        !isInvalid && valid && styles.valid,
        className,
      )}
      {...rest}
    />
  );
});
