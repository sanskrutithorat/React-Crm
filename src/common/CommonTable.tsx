import {
  flexRender,
  getCoreRowModel,
  useReactTable,
} from '@tanstack/react-table';

import type { CustomColumnDef } from './ColumnTypes';

interface Props<T> {
  data: T[];
  columns: CustomColumnDef<T>[];
}

const CommonTable = <T,>({
  data,
  columns,
}: Props<T>) => {
  const table = useReactTable({
    data,
    columns,
    getCoreRowModel: getCoreRowModel(),
  });

  return (
    <div className="common-table-wrapper">
      <table className="common-table">
        <thead>
          {table.getHeaderGroups().map((headerGroup) => (
            <tr key={headerGroup.id}>
              {headerGroup.headers.map((header) => {
                const columnDef =
                  header.column.columnDef as CustomColumnDef<T>;

                return (
                  <th
                    key={header.id}
                    className={columnDef.headerClassName || ''}
                  >
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          columnDef.header,
                          header.getContext()
                        )}
                  </th>
                );
              })}
            </tr>
          ))}
        </thead>

        <tbody>
          {table.getRowModel().rows.map((row) => (
            <tr key={row.id}>
              {row.getVisibleCells().map((cell) => {
                const columnDef =
                  cell.column.columnDef as CustomColumnDef<T>;

                return (
                  <td
                    key={cell.id}
                    className={
                      columnDef.contentClassName || ''
                    }
                  >
                    {flexRender(
                      columnDef.cell,
                      cell.getContext()
                    )}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CommonTable;