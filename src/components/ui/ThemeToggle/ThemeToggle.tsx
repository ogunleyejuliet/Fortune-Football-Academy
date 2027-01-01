"use client";

import { Select } from "../Select";

export type ThemeMode = "light" | "dark" | "system";

export interface ThemeToggleProps {
  value: ThemeMode;
  onChange: (value: ThemeMode) => void;
  disabled?: boolean;
}

export function ThemeToggle({ value, onChange, disabled = false }: ThemeToggleProps) {
  return (
    <Select
      aria-label="Theme preference"
      value={value}
      disabled={disabled}
      onValueChange={(next) => onChange(next as ThemeMode)}
      options={[
        { value: "light", label: "Light" },
        { value: "dark", label: "Dark" },
        { value: "system", label: "System" },
      ]}
    />
  );
}
