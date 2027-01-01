"use client";

import { useId } from "react";
import * as RadixSwitch from "@radix-ui/react-switch";
import styles from "./Switch.module.css";

export interface SwitchProps {
  id?: string;
  label: string;
  checked?: boolean;
  defaultChecked?: boolean;
  onCheckedChange?: (checked: boolean) => void;
  disabled?: boolean;
}

export function Switch({
  id,
  label,
  checked,
  defaultChecked,
  onCheckedChange,
  disabled = false,
}: SwitchProps) {
  const generatedId = useId();
  const controlId = id ?? generatedId;

  return (
    <label htmlFor={controlId} className={styles.row}>
      <RadixSwitch.Root
        id={controlId}
        checked={checked}
        defaultChecked={defaultChecked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className={styles.root}
      >
        <RadixSwitch.Thumb className={styles.thumb} />
      </RadixSwitch.Root>
      <span className={styles.label}>{label}</span>
    </label>
  );
}
