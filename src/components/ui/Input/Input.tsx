import { forwardRef, type InputHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/cn";
import styles from "./Input.module.css";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  invalid?: boolean;
  valid?: boolean;
  leadingIcon?: ReactNode;
  trailingAdornment?: ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    invalid = false,
    valid = false,
    leadingIcon,
    trailingAdornment,
    disabled = false,
    className,
    ...rest
  },
  ref,
) {
  const isInvalid = invalid || rest["aria-invalid"] === true;

  return (
    <div
      className={cn(
        styles.wrapper,
        isInvalid && styles.invalid,
        !isInvalid && valid && styles.valid,
        disabled && styles.disabled,
        className,
      )}
    >
      {leadingIcon && (
        <span className={styles.adornment} aria-hidden="true">
          {leadingIcon}
        </span>
      )}
      <input
        ref={ref}
        disabled={disabled}
        aria-invalid={isInvalid || undefined}
        className={styles.input}
        {...rest}
      />
      {trailingAdornment && <span className={styles.adornment}>{trailingAdornment}</span>}
    </div>
  );
});
