import type { ColumnDef } from '@tanstack/react-table';

export type CustomColumnDef<T> = ColumnDef<T> & {
  headerClassName?: string;
  contentClassName?: string;
  showTooltip?: boolean;
};