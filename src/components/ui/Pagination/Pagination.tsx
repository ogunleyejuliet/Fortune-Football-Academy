import { CaretLeft, CaretRight } from "@phosphor-icons/react";
import { cn } from "@/lib/cn";
import { Button } from "../Button";
import styles from "./Pagination.module.css";

export interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function Pagination({ currentPage, totalPages, onPageChange }: PaginationProps) {
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1);

  return (
    <nav aria-label="Pagination" className={styles.nav}>
      <Button
        variant="outlined"
        size="small"
        disabled={currentPage <= 1}
        leadingIcon={<CaretLeft size={16} />}
        onClick={() => onPageChange(currentPage - 1)}
      >
        Previous
      </Button>
      {pages.map((page) => (
        <button
          key={page}
          type="button"
          aria-current={page === currentPage ? "page" : undefined}
          onClick={() => onPageChange(page)}
          className={cn(styles.page, page === currentPage && styles.active)}
        >
          {page}
        </button>
      ))}
      <Button
        variant="outlined"
        size="small"
        disabled={currentPage >= totalPages}
        trailingIcon={<CaretRight size={16} />}
        onClick={() => onPageChange(currentPage + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
