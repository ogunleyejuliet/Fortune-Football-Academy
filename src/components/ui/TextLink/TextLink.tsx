import { forwardRef, type AnchorHTMLAttributes } from "react";
import { cn } from "@/lib/cn";
import styles from "./TextLink.module.css";

export interface TextLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: "default" | "muted";
}

export const TextLink = forwardRef<HTMLAnchorElement, TextLinkProps>(function TextLink(
  { variant = "default", className, children, ...rest },
  ref,
) {
  return (
    <a
      ref={ref}
      className={cn(styles.link, variant === "muted" && styles.muted, className)}
      {...rest}
    >
      {children}
    </a>
  );
});
