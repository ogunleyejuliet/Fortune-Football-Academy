"use client";

import type { ReactNode } from "react";
import * as RadixAccordion from "@radix-ui/react-accordion";
import { CaretDown } from "@phosphor-icons/react";
import styles from "./Accordion.module.css";

export interface AccordionItem {
  value: string;
  title: string;
  content: ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultValue?: string;
}

export function Accordion({ items, defaultValue }: AccordionProps) {
  return (
    <RadixAccordion.Root type="single" collapsible defaultValue={defaultValue} className={styles.root}>
      {items.map((item) => (
        <RadixAccordion.Item key={item.value} value={item.value} className={styles.item}>
          <RadixAccordion.Header className={styles.header}>
            <RadixAccordion.Trigger className={styles.trigger}>
              <span>{item.title}</span>
              <CaretDown size={16} className={styles.chevron} aria-hidden="true" />
            </RadixAccordion.Trigger>
          </RadixAccordion.Header>
          <RadixAccordion.Content className={styles.content}>{item.content}</RadixAccordion.Content>
        </RadixAccordion.Item>
      ))}
    </RadixAccordion.Root>
  );
}
