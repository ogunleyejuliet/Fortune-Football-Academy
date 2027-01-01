"use client";

import type { ReactNode } from "react";
import * as RadixMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@/lib/cn";
import styles from "./DropdownMenu.module.css";

export interface MenuItem {
  id: string;
  label: string;
  destructive?: boolean;
  onSelect: () => void;
}

export interface DropdownMenuProps {
  trigger: ReactNode;
  items: MenuItem[];
}

export function DropdownMenu({ trigger, items }: DropdownMenuProps) {
  return (
    <RadixMenu.Root>
      <RadixMenu.Trigger asChild>{trigger}</RadixMenu.Trigger>
      <RadixMenu.Portal>
        <RadixMenu.Content className={styles.content} sideOffset={4}>
          {items.map((item) => (
            <RadixMenu.Item
              key={item.id}
              onSelect={item.onSelect}
              className={cn(styles.item, item.destructive && styles.destructive)}
            >
              {item.label}
            </RadixMenu.Item>
          ))}
        </RadixMenu.Content>
      </RadixMenu.Portal>
    </RadixMenu.Root>
  );
}
