import { useState } from 'react';
import { nanoid } from 'nanoid';
import { SpreadsheetData, Sheet, Row, Priority, Status } from '../types/spreadsheet';

const createEmptyRow = (): Row => ({
  id: nanoid(),
  jobRequest: '',
  submitted: '',
  status: 'Need to start',
  submitter: '',
  url: '',
  assigned: '',
  priority: 'Low',
  dueDate: '',
  estValue: '',
});

const createEmptySheet = (name: string): Sheet => ({
  id: nanoid(),
  name,
  rows: [
    {
      id: nanoid(),
      jobRequest: 'Launch social media campaign for pro...',
      submitted: '15-11-2024',
      status: 'In-process',
      submitter: 'Aisha Patel',
      url: 'www.aishapatel.c...',
      assigned: 'Sophie Choudhury',
      priority: 'Medium',
      dueDate: '20-11-2024',
      estValue: '6,200,000 ₹',
    },
    {
      id: nanoid(),
      jobRequest: 'Update press kit for company redesign',
      submitted: '28-10-2024',
      status: 'Need to start',
      submitter: 'Irfan Khan',
      url: 'www.irfankhan.c...',
      assigned: 'Tejas Pandey',
      priority: 'High',
      dueDate: '30-10-2024',
      estValue: '3,500,000 ₹',
    },
    {
      id: nanoid(),
      jobRequest: 'Finalize user testing feedback for appli...',
      submitted: '05-12-2024',
      status: 'In-process',
      submitter: 'Mark Johnson',
      url: 'www.markjohnso...',
      assigned: 'Rachel Lee',
      priority: 'Medium',
      dueDate: '10-12-2024',
      estValue: '4,750,000 ₹',
    },
    {
      id: nanoid(),
      jobRequest: 'Design financial report for Q4',
      submitted: '10-01-2025',
      status: 'Complete',
      submitter: 'Emily Green',
      url: 'www.emily.green....',
      assigned: 'Tom Wright',
      priority: 'Low',
      dueDate: '15-01-2025',
      estValue: '5,900,000 ₹',
    },
    {
      id: nanoid(),
      jobRequest: 'Prepare financial report for Q4',
      submitted: '25-01-2025',
      status: 'Blocked',
      submitter: 'Jessica Brown',
      url: 'www.jessicabrow...',
      assigned: 'Kevin Smith',
      priority: 'Low',
      dueDate: '30-01-2025',
      estValue: '2,800,000 ₹',
    },
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
    createEmptyRow(),
  ],
});

export const useSpreadsheet = () => {
  const [data, setData] = useState<SpreadsheetData>(() => {
    const initialSheet = createEmptySheet('Q3 Financial Overview');
    return {
      sheets: [initialSheet],
      activeSheetId: initialSheet.id,
    };
  });

  const activeSheet = data.sheets.find(sheet => sheet.id === data.activeSheetId)!;

  const updateCell = (rowId: string, field: keyof Row, value: string | Priority | Status) => {
    setData(prev => ({
      ...prev,
      sheets: prev.sheets.map(sheet =>
        sheet.id === prev.activeSheetId
          ? {
              ...sheet,
              rows: sheet.rows.map(row =>
                row.id === rowId ? { ...row, [field]: value } : row
              ),
            }
          : sheet
      ),
    }));
  };

  const addRow = () => {
    setData(prev => ({
      ...prev,
      sheets: prev.sheets.map(sheet =>
        sheet.id === prev.activeSheetId
          ? { ...sheet, rows: [...sheet.rows, createEmptyRow()] }
          : sheet
      ),
    }));
  };

  const addSheet = () => {
    const newSheet = createEmptySheet(`Sheet ${data.sheets.length + 1}`);
    setData(prev => ({
      sheets: [...prev.sheets, newSheet],
      activeSheetId: newSheet.id,
    }));
  };

  const setActiveSheet = (sheetId: string) => {
    setData(prev => ({ ...prev, activeSheetId: sheetId }));
  };

  return {
    data,
    activeSheet,
    updateCell,
    addRow,
    addSheet,
    setActiveSheet,
  };
};

