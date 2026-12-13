const styles = {
  Active:
    "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  Warning:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  Fault:
    "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  Offline:
    "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-400",
  Clean:
    "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
  "Needs Cleaning":
    "bg-orange-50 text-orange-700 dark:bg-orange-500/10 dark:text-orange-400",
  Overdue:
    "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400",
  Pending:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400",
  "In Progress":
    "bg-blue-50 text-blue-700 dark:bg-blue-500/10 dark:text-blue-400",
  Completed:
    "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400",
};

function StatusBadge({ status }) {
  return (
    <span
      className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ${
        styles[status] ||
        "bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300"
      }`}
    >
      {status}
    </span>
  );
}

export default StatusBadge;