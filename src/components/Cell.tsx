import React, { useState, useRef, useEffect } from 'react';
import { Priority, Status } from '../types/spreadsheet';
import { Tag } from './Tag';

interface CellProps {
  value: string | Priority | Status;
  onUpdate: (value: string | Priority | Status) => void;
  type: 'text' | 'priority' | 'status';
}

const priorityOptions: Priority[] = ['Low', 'Medium', 'High'];
const statusOptions: Status[] = ['In-process', 'Need to start', 'Complete', 'Blocked'];

export const Cell: React.FC<CellProps> = ({ value, onUpdate, type }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editValue, setEditValue] = useState(value.toString());
  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);

  useEffect(() => {
    if (isEditing && inputRef.current) {
      inputRef.current.focus();
      if (inputRef.current instanceof HTMLInputElement) {
        inputRef.current.select();
      }
    }
  }, [isEditing]);

  const handleDoubleClick = () => {
    setIsEditing(true);
    setEditValue(value.toString());
  };

  const handleSubmit = () => {
    if (type === 'priority') {
      onUpdate(editValue as Priority);
    } else if (type === 'status') {
      onUpdate(editValue as Status);
    } else {
      onUpdate(editValue);
    }
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    } else if (e.key === 'Escape') {
      setIsEditing(false);
      setEditValue(value.toString());
    }
  };

  const handleBlur = () => {
    handleSubmit();
  };

  if (isEditing) {
    if (type === 'priority') {
      return (
        <select
          ref={inputRef as React.RefObject<HTMLSelectElement>}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full px-2 py-1 border border-blue-500 rounded focus:outline-none"
        >
          {priorityOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    }

    if (type === 'status') {
      return (
        <select
          ref={inputRef as React.RefObject<HTMLSelectElement>}
          value={editValue}
          onChange={(e) => setEditValue(e.target.value)}
          onBlur={handleBlur}
          onKeyDown={handleKeyDown}
          className="w-full px-2 py-1 border border-blue-500 rounded focus:outline-none"
        >
          {statusOptions.map(option => (
            <option key={option} value={option}>{option}</option>
          ))}
        </select>
      );
    }

    return (
      <input
        ref={inputRef as React.RefObject<HTMLInputElement>}
        type="text"
        value={editValue}
        onChange={(e) => setEditValue(e.target.value)}
        onBlur={handleBlur}
        onKeyDown={handleKeyDown}
        className="w-full px-2 py-1 border border-blue-500 rounded focus:outline-none"
      />
    );
  }

  return (
    <div
      onDoubleClick={handleDoubleClick}
      className="w-full h-full px-2 py-1 cursor-pointer hover:bg-gray-50"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter') {
          handleDoubleClick();
        }
      }}
    >
      {type === 'priority' ? (
        <Tag value={value as Priority} type="priority" />
      ) : type === 'status' ? (
        <Tag value={value as Status} type="status" />
      ) : (
        <span>{value}</span>
      )}
    </div>
  );
};

