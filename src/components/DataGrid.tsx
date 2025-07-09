import React from 'react';
import { Row, Priority, Status } from '../types/spreadsheet';
import { Cell } from './Cell';

interface DataGridProps {
  rows: Row[];
  onUpdateCell: (rowId: string, field: keyof Row, value: string | Priority | Status) => void;
  onAddRow: () => void;
}

const columns = [
  { key: 'jobRequest' as keyof Row, label: 'JOB REQUEST', type: 'text' as const },
  { key: 'submitted' as keyof Row, label: 'SUBMITTED', type: 'text' as const },
  { key: 'status' as keyof Row, label: 'STATUS', type: 'status' as const },
  { key: 'submitter' as keyof Row, label: 'SUBMITTER', type: 'text' as const },
  { key: 'url' as keyof Row, label: 'URL', type: 'text' as const },
  { key: 'assigned' as keyof Row, label: 'ASSIGNED', type: 'text' as const },
  { key: 'priority' as keyof Row, label: 'PRIORITY', type: 'priority' as const },
  { key: 'dueDate' as keyof Row, label: 'DUE DATE', type: 'text' as const },
  { key: 'estValue' as keyof Row, label: 'EST. VALUE', type: 'text' as const },
];

export const DataGrid: React.FC<DataGridProps> = ({ rows, onUpdateCell, onAddRow }) => {
  return (
    <div className="flex-1 overflow-auto bg-white">
      <div className="min-w-full">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-white border-b border-gray-300">
              <th className="w-8 px-2 py-2 text-xs font-medium text-gray-700 border-r border-gray-300 bg-gray-50">
                #
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-3 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wider border-r border-gray-300 bg-white"
                >
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, index) => (
              <tr
                key={row.id}
                className={`border-b border-gray-200 hover:bg-gray-50`}
              >
                <td className="w-8 px-2 py-2 text-xs text-gray-600 text-center border-r border-gray-200 bg-gray-50">
                  {index + 1}
                </td>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-0 py-0 border-r border-gray-200"
                  >
                    <Cell
                      value={row[column.key]}
                      onUpdate={(value) => onUpdateCell(row.id, column.key, value)}
                      type={column.type}
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="p-4 bg-white border-t border-gray-200">
        <button
          onClick={onAddRow}
          className="px-4 py-2 text-sm font-medium text-blue-600 bg-white border border-blue-600 rounded hover:bg-blue-50 focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          + Add Row
        </button>
      </div>
    </div>
  );
};

