import { Priority, Status } from "../types/spreadsheet";

export const getPriorityColor = (priority: Priority): string => {
  switch (priority) {
    case "Low":
      return "bg-priority-low text-white";
    case "Medium":
      return "bg-priority-medium text-white";
    case "High":
      return "bg-priority-high text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

export const getStatusColor = (status: Status): string => {
  switch (status) {
    case "In-process":
      return "bg-status-in-process text-gray-800";
    case "Need to start":
      return "bg-status-need-to-start text-gray-800";
    case "Complete":
      return "bg-status-complete text-gray-800";
    case "Blocked":
      return "bg-status-blocked text-gray-800";
    default:
      return "bg-gray-500 text-white";
  }
};

