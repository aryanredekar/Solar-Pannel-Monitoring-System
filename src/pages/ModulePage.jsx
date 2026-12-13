import { Construction } from "lucide-react";

function ModulePage({ title, description }) {
  return (
    <div className="flex min-h-[60vh] items-center justify-center">
      <div className="max-w-lg text-center">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400">
          <Construction size={30} />
        </div>

        <h1 className="mt-6 text-3xl font-bold text-slate-900 dark:text-white">
          {title}
        </h1>

        <p className="mt-3 text-slate-500 dark:text-slate-400">
          {description}
        </p>

        <div className="mt-6 inline-flex rounded-full bg-slate-100 px-4 py-2 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
          Module foundation ready
        </div>
      </div>
    </div>
  );
}

export default ModulePage;