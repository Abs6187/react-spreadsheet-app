import React from 'react';
import { Row, Priority, Status } from '../types/spreadsheet';
import { Cell } from './Cell';

interface DataGridProps {
  rows: Row[];
  onUpdateCell: (rowId: string, field: keyof Row, value: string | Priority | Status) => void;
  onAddRow: () => void;
}

const columns = [
  { key: 'jobRequest' as keyof Row, label: 'Job Request', type: 'text' as const },
  { key: 'submitted' as keyof Row, label: 'Submitted', type: 'text' as const },
  { key: 'status' as keyof Row, label: 'Status', type: 'status' as const },
  { key: 'submitter' as keyof Row, label: 'Submitter', type: 'text' as const },
  { key: 'url' as keyof Row, label: 'URL', type: 'text' as const },
  { key: 'assigned' as keyof Row, label: 'Assigned', type: 'text' as const },
  { key: 'priority' as keyof Row, label: 'Priority', type: 'priority' as const },
  { key: 'dueDate' as keyof Row, label: 'Due Date', type: 'text' as const },
  { key: 'estValue' as keyof Row, label: 'Est. Value', type: 'text' as const },
];

export const DataGrid: React.FC<DataGridProps> = ({ rows, onUpdateCell, onAddRow }) => {
  return (
    <div className="flex-1 overflow-auto">
      <div className="min-w-full">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-100">
              <th className="w-12 px-2 py-2 text-xs font-medium text-gray-500 border border-gray-200">
                #
              </th>
              {columns.map((column) => (
                <th
                  key={column.key}
                  className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider border border-gray-200"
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
                className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
              >
                <td className="w-12 px-2 py-1 text-xs text-gray-500 text-center border border-gray-200">
                  {index + 1}
                </td>
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className="px-0 py-0 border border-gray-200"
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
      <div className="p-4">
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

