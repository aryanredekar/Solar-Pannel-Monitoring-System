import {
  AlertTriangle,
  BarChart3,
  Bell,
  Boxes,
  ClipboardCheck,
  CloudSun,
  LayoutDashboard,
  LogOut,
  Settings,
  ShieldCheck,
  Sparkles,
  Sun,
  Users,
  Wrench,
  X,
  Zap,
} from "lucide-react";

import { NavLink } from "react-router-dom";

const navigation = [
  {
    title: "Overview",
    items: [
      {
        name: "Dashboard",
        path: "/dashboard",
        icon: LayoutDashboard,
      },
      {
        name: "Plant Overview",
        path: "/plant",
        icon: Boxes,
      },
    ],
  },
  {
    title: "Monitoring",
    items: [
      {
        name: "Panel Monitoring",
        path: "/panels",
        icon: Sun,
      },
      {
        name: "Energy Generation",
        path: "/energy",
        icon: Zap,
      },
      {
        name: "Energy Consumption",
        path: "/consumption",
        icon: BarChart3,
      },
      {
        name: "Weather",
        path: "/weather",
        icon: CloudSun,
      },
    ],
  },
  {
    title: "Operations",
    items: [
      {
        name: "Cleaning",
        path: "/cleaning",
        icon: Sparkles,
      },
      {
        name: "Maintenance",
        path: "/maintenance",
        icon: Wrench,
      },
      {
        name: "Alerts",
        path: "/alerts",
        icon: Bell,
      },
    ],
  },
  {
    title: "Management",
    items: [
      {
        name: "Reports",
        path: "/reports",
        icon: ClipboardCheck,
      },
      {
        name: "Users",
        path: "/users",
        icon: Users,
      },
      {
        name: "Settings",
        path: "/settings",
        icon: Settings,
      },
    ],
  },
];

function Sidebar({ mobileOpen, onClose }) {
  return (
    <>
      {mobileOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-slate-950/50 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed inset-y-0 left-0 z-50 flex w-72 flex-col
          border-r border-slate-200 bg-white
          transition-transform duration-300
          dark:border-slate-800 dark:bg-slate-950
          lg:static lg:z-auto lg:translate-x-0
          ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex h-20 items-center justify-between border-b border-slate-200 px-6 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-amber-100 text-amber-600 dark:bg-amber-500/15 dark:text-amber-400">
              <Sun size={25} strokeWidth={2.5} />
            </div>

            <div>
              <h1 className="font-bold tracking-tight text-slate-900 dark:text-white">
                Solar Monitor
              </h1>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Energy Management
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 lg:hidden dark:hover:bg-slate-800"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-6 overflow-y-auto px-4 py-6">
          {navigation.map((section) => (
            <div key={section.title}>
              <p className="mb-2 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
                {section.title}
              </p>

              <div className="space-y-1">
                {section.items.map((item) => {
                  const Icon = item.icon;

                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      onClick={onClose}
                      className={({ isActive }) =>
                        `
                        flex items-center gap-3 rounded-xl px-3 py-2.5
                        text-sm font-medium transition
                        ${
                          isActive
                            ? "bg-amber-50 text-amber-700 dark:bg-amber-500/10 dark:text-amber-400"
                            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-white"
                        }
                        `
                      }
                    >
                      <Icon size={19} />
                      <span>{item.name}</span>
                    </NavLink>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Demo indicator */}
        <div className="border-t border-slate-200 p-4 dark:border-slate-800">
          <div className="rounded-2xl bg-slate-50 p-4 dark:bg-slate-900">
            <div className="flex items-center gap-2">
              <ShieldCheck
                size={18}
                className="text-green-500"
              />

              <span className="text-xs font-semibold text-slate-700 dark:text-slate-200">
                Demo Environment
              </span>
            </div>

            <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
              Monitoring values are simulated software data.
            </p>
          </div>

          <button
            type="button"
            className="mt-3 flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900"
          >
            <LogOut size={19} />
            Logout
          </button>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;