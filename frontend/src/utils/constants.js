/** Application-wide constants */

export const COMPLAINT_CATEGORIES = [
  'Water Supply',
  'Electricity',
  'Garbage',
  'Roads',
  'Internet',
  'Public Safety',
  'Other',
];

export const COMPLAINT_STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

export const COMPLAINT_PRIORITIES = ['Low', 'Medium', 'High', 'Critical'];

export const STATUS_COLORS = {
  Pending: 'bg-yellow-500/15 text-yellow-600 dark:text-yellow-400 border-yellow-500/30',
  'In Progress': 'bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30',
  Resolved: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30',
  Rejected: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
};

export const PRIORITY_COLORS = {
  Low: 'bg-slate-500/15 text-slate-600 dark:text-slate-400 border-slate-500/30',
  Medium: 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30',
  High: 'bg-orange-500/15 text-orange-600 dark:text-orange-400 border-orange-500/30',
  Critical: 'bg-red-500/15 text-red-600 dark:text-red-400 border-red-500/30',
};

export const CATEGORY_ICONS = {
  'Water Supply': '💧',
  Electricity: '⚡',
  Garbage: '🗑️',
  Roads: '🛣️',
  Internet: '🌐',
  'Public Safety': '🛡️',
  Other: '📋',
};
