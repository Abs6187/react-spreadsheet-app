export type Priority = 'Low' | 'Medium' | 'High';
export type Status = 'In-process' | 'Need to start' | 'Complete' | 'Blocked';

export interface Row {
  id: string;
  jobRequest: string;
  submitted: string;
  status: Status;
  submitter: string;
  url: string;
  assigned: string;
  priority: Priority;
  dueDate: string;
  estValue: string;
}

export interface Sheet {
  id: string;
  name: string;
  rows: Row[];
}

export interface SpreadsheetData {
  sheets: Sheet[];
  activeSheetId: string;
}

