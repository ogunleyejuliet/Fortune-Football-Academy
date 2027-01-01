"use client";

import { useId } from "react";
import * as RadixCheckbox from "@radix-ui/react-checkbox";
import { Check, Minus } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import styles from "./Checkbox.module.css";

export interface CheckboxProps {
  id?: string;
  label: string;
  checked?: boolean | "indeterminate";
  defaultChecked?: boolean | "indeterminate";
  onCheckedChange?: (checked: boolean | "indeterminate") => void;
  disabled?: boolean;
}

export function Checkbox({
  id,
  label,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
}: CheckboxProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return (
    <label htmlFor={controlId} className={cn(styles.row, disabled && styles.disabled)}>
      <RadixCheckbox.Root
        id={controlId}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={styles.box}
      >
        <RadixCheckbox.Indicator>
          {checked === "indeterminate" ? <Minus size={14} weight="bold" /> : <Check size={14} weight="bold" />}
        </RadixCheckbox.Indicator>
      </RadixCheckbox.Root>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
