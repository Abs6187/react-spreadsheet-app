import React from 'react';
import { Priority, Status } from '../types/spreadsheet';
import { getPriorityColor, getStatusColor } from '../utils/color';

interface TagProps {
  value: Priority | Status;
  type: 'priority' | 'status';
}

export const Tag: React.FC<TagProps> = ({ value, type }) => {
  const colorClass = type === 'priority' 
    ? getPriorityColor(value as Priority)
    : getStatusColor(value as Status);

  return (
    <span className={`inline-block px-2 py-1 text-xs font-medium rounded-md ${colorClass}`}>
      {value}
    </span>
  );
};

