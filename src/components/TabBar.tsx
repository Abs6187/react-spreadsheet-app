import React from 'react';
import { PlusIcon } from '@heroicons/react/24/outline';
import { Sheet } from '../types/spreadsheet';

interface TabBarProps {
  sheets: Sheet[];
  activeSheetId: string;
  onSheetSelect: (sheetId: string) => void;
  onAddSheet: () => void;
}

export const TabBar: React.FC<TabBarProps> = ({
  sheets,
  activeSheetId,
  onSheetSelect,
  onAddSheet,
}) => {
  const predefinedTabs = ['All Orders', 'Pending', 'Reviewed', 'Arrived'];

  return (
    <div className="flex items-center bg-gray-100 border-t border-gray-300 px-4 py-2">
      {predefinedTabs.map((tabName) => {
        const sheet = sheets.find(s => s.name === tabName);
        const isActive = sheet ? sheet.id === activeSheetId : false;
        return (
          <button
            key={tabName}
            onClick={() => sheet && onSheetSelect(sheet.id)}
            className={`px-4 py-2 text-sm font-medium border-r border-gray-300 hover:bg-gray-200 ${
              isActive
                ? 'bg-white text-gray-900 border-t-2 border-blue-500 -mb-px' // Active tab styling
                : 'bg-gray-100 text-gray-600'
            }`}
          >
            {tabName}
          </button>
        );
      })}
      <button
        onClick={onAddSheet}
        className="px-3 py-2 text-gray-600 hover:bg-gray-200 hover:text-gray-900"
        title="Add new sheet"
      >
        <PlusIcon className="w-4 h-4" />
      </button>
    </div>
  );
};

