"use client";

import { forwardRef, useState } from "react";
import { Eye, EyeSlash } from "@phosphor-icons/react";
import { IconButton } from "../IconButton";
import { Input, type InputProps } from "../Input";

export type PasswordInputProps = Omit<InputProps, "type" | "trailingAdornment">;

export const PasswordInput = forwardRef<HTMLInputElement, PasswordInputProps>(function PasswordInput(
  { disabled = false, ...rest },
  ref,
) {
  const [visible, setVisible] = useState(false);

  return (
    <Input
      ref={ref}
      type={visible ? "text" : "password"}
      disabled={disabled}
      trailingAdornment={
        <IconButton
          size="small"
          variant="ghost"
          disabled={disabled}
          aria-label={visible ? "Hide password" : "Show password"}
          icon={visible ? <EyeSlash size={16} /> : <Eye size={16} />}
          onClick={() => setVisible((prev) => !prev)}
        />
      }
      {...rest}
    />
  );
});
