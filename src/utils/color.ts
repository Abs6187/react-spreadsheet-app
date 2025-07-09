import { Priority, Status } from "../types/spreadsheet";

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case "Low":
      return "bg-priority-low-DEFAULT text-priority-low-text";
    case "Medium":
      return "bg-priority-medium-DEFAULT text-priority-medium-text";
    case "High":
      return "bg-priority-high-DEFAULT text-priority-high-text";
    default:
      return "bg-gray-100 text-gray-800";
  }
};

export const getStatusColor = (status: Status): string => {
  switch (status) {
    case "In-process":
      return "bg-status-in-process-DEFAULT text-status-in-process-text";
    case "Need to start":
      return "bg-status-need-to-start-DEFAULT text-status-need-to-start-text";
    case "Complete":
      return "bg-status-complete-DEFAULT text-status-complete-text";
    case "Blocked":
      return "bg-status-blocked-DEFAULT text-status-blocked-text";
    default:
      return "bg-gray-100 text-gray-800";
  }
};


