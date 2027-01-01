"use client";

import { Select } from "../Select";

export interface LinkedChildOption {
  id: string;
  name: string;
  programme: string;
}

export interface ChildSwitcherProps {
  childrenList: LinkedChildOption[];
  selectedChildId: string;
  onSelectChild: (childId: string) => void;
  disabled?: boolean;
}

export function ChildSwitcher({
  childrenList,
  selectedChildId,
  onSelectChild,
  disabled = false,
}: ChildSwitcherProps) {
  return (
    <Select
      aria-label="Select child"
      value={selectedChildId}
      disabled={disabled}
      onValueChange={onSelectChild}
      options={childrenList.map((child) => ({
        value: child.id,
        label: `${child.name} (${child.programme})`,
      }))}
    />
  );
}
