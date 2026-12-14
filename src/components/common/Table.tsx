import type { ReactNode } from 'react';

export interface Column<T> {
  header: string;
  render: (row: T) => ReactNode;
  className?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string | number;
  isHighlighted?: (row: T) => boolean;
  emptyMessage?: string;
}

const Table = <T,>({ columns, rows, rowKey, isHighlighted, emptyMessage = 'Nothing to show yet.' }: TableProps<T>) => {
  if (rows.length === 0) {
    return <p className="text-gray-400 text-center py-6">{emptyMessage}</p>;
  }
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead>
          <tr className="border-b border-gray-700 text-gray-400 uppercase text-xs tracking-wide">
            {columns.map((col) => (
              <th key={col.header} className={`px-3 py-2 font-semibold ${col.className ?? ''}`}>
                {col.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => {
            const highlighted = isHighlighted?.(row) ?? false;
            return (
              <tr
                key={rowKey(row)}
                className={`border-b border-gray-800 ${highlighted ? 'bg-[#FF3A2F]/15 font-semibold' : 'hover:bg-white/5'}`}
              >
                {columns.map((col) => (
                  <td key={col.header} className={`px-3 py-2 align-top ${col.className ?? ''}`}>
                    {col.render(row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
};

export default Table;
