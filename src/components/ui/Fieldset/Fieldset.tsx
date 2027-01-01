import type { FieldsetHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./Fieldset.module.css";

export interface FieldsetProps extends FieldsetHTMLAttributes<HTMLFieldSetElement> {
  legend: string;
}

export function Fieldset({ legend, className, children, ...rest }: FieldsetProps) {
  return (
    <fieldset className={cn(styles.fieldset, className)} {...rest}>
      <legend className={styles.legend}>{legend}</legend>
      {children}
    </fieldset>
  );
}
