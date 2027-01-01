"use client";

import * as RadixRadioGroup from "@radix-ui/react-radio-group";
import styles from "./RadioGroup.module.css";

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface RadioGroupProps {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  options: RadioOption[];
  disabled?: boolean;
  "aria-label"?: string;
}

export function RadioGroup({
  value,
  defaultValue,
  onValueChange,
  options,
  disabled = false,
  "aria-label": ariaLabel,
}: RadioGroupProps) {
  return (
    <RadixRadioGroup.Root
      value={value}
      defaultValue={defaultValue}
      onValueChange={onValueChange}
      disabled={disabled}
      aria-label={ariaLabel}
      className={styles.group}
    >
      {options.map((opt) => (
        <label key={opt.value} className={styles.row}>
          <RadixRadioGroup.Item value={opt.value} disabled={opt.disabled} className={styles.item}>
            <RadixRadioGroup.Indicator className={styles.indicator} />
          </RadixRadioGroup.Item>
          <span className={styles.label}>{opt.label}</span>
        </label>
      ))}
    </RadixRadioGroup.Root>
  );
}
