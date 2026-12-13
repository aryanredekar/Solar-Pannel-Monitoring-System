function DashboardCard({
  title,
  value,
  unit,
  icon: Icon,
  description,
  trend,
  trendPositive = true,
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md dark:border-slate-800 dark:bg-slate-950">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
            {title}
          </p>

          <div className="mt-2 flex items-baseline gap-1">
            <span className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
              {value}
            </span>

            {unit && (
              <span className="text-sm font-medium text-slate-500 dark:text-slate-400">
                {unit}
              </span>
            )}
          </div>
        </div>

        {Icon && (
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
            <Icon size={21} />
          </div>
        )}
      </div>

      {(description || trend) && (
        <div className="mt-4 flex items-center justify-between text-xs">
          {description && (
            <span className="text-slate-500 dark:text-slate-400">
              {description}
            </span>
          )}

          {trend && (
            <span
              className={
                trendPositive
                  ? "font-semibold text-green-600 dark:text-green-400"
                  : "font-semibold text-red-600 dark:text-red-400"
              }
            >
              {trend}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

export default DashboardCard;