import {
  Activity,
  AlertTriangle,
  Gauge,
  PanelsTopLeft,
  Sparkles,
  TrendingUp,
  Wrench,
  Zap,
} from "lucide-react";

import DashboardCard from "../components/DashboardCard";
import StatusBadge from "../components/StatusBadge";

const recentPanels = [
  {
    id: "SP-001",
    location: "Block A",
    power: "257 W",
    efficiency: "91%",
    temperature: "39°C",
    status: "Active",
  },
  {
    id: "SP-002",
    location: "Block A",
    power: "241 W",
    efficiency: "88%",
    temperature: "41°C",
    status: "Active",
  },
  {
    id: "SP-003",
    location: "Block B",
    power: "276 W",
    efficiency: "94%",
    temperature: "37°C",
    status: "Active",
  },
  {
    id: "SP-004",
    location: "Block B",
    power: "181 W",
    efficiency: "71%",
    temperature: "46°C",
    status: "Warning",
  },
  {
    id: "SP-005",
    location: "Block C",
    power: "92 W",
    efficiency: "48%",
    temperature: "52°C",
    status: "Fault",
  },
];

function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="text-sm font-medium text-amber-600 dark:text-amber-400">
            Solar Energy Management
          </p>

          <h1 className="mt-1 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Dashboard
          </h1>

          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Monitor your solar plant performance in real time.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-2.5 text-sm font-medium text-green-700 dark:border-green-500/20 dark:bg-green-500/10 dark:text-green-400">
          <Activity size={17} />

          <span>Simulation Active</span>

          <span className="hidden text-xs text-green-600 sm:inline dark:text-green-500">
            • Updated just now
          </span>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <DashboardCard
          title="Total Energy Generated"
          value="425.6"
          unit="kWh"
          icon={Zap}
          description="All time generation"
          trend="+8.4%"
        />

        <DashboardCard
          title="Today's Generation"
          value="42.6"
          unit="kWh"
          icon={TrendingUp}
          description="Compared with yesterday"
          trend="+5.2%"
        />

        <DashboardCard
          title="Current Power"
          value="18.6"
          unit="kW"
          icon={Gauge}
          description="Current plant output"
          trend="+2.8%"
        />

        <DashboardCard
          title="Average Efficiency"
          value="87.4"
          unit="%"
          icon={Activity}
          description="Across active panels"
          trend="+1.6%"
        />
      </div>

      {/* Secondary KPIs */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Active Panels"
          value="24"
          unit="/ 25"
          icon={PanelsTopLeft}
          description="96% availability"
        />

        <DashboardCard
          title="Needs Cleaning"
          value="4"
          icon={Sparkles}
          description="Panels require attention"
        />

        <DashboardCard
          title="Maintenance Required"
          value="3"
          icon={Wrench}
          description="Open maintenance tasks"
        />

        <DashboardCard
          title="Active Alerts"
          value="5"
          icon={AlertTriangle}
          description="Requires attention"
        />
      </div>

      {/* Chart placeholders */}
      <div className="grid gap-6 xl:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm xl:col-span-2 dark:border-slate-800 dark:bg-slate-950">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="font-semibold text-slate-900 dark:text-white">
                Energy Generation
              </h2>

              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Today's simulated generation
              </p>
            </div>

            <select className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-600 outline-none dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300">
              <option>Today</option>
              <option>7 Days</option>
              <option>30 Days</option>
            </select>
          </div>

          <div className="mt-6 flex h-64 items-end gap-2 rounded-xl bg-slate-50 p-5 dark:bg-slate-900">
            {[28, 34, 30, 42, 50, 62, 71, 65, 78, 86, 72, 58].map(
              (height, index) => (
                <div
                  key={index}
                  className="flex flex-1 flex-col justify-end"
                >
                  <div
                    className="rounded-t-lg bg-amber-400 transition hover:bg-amber-500"
                    style={{ height: `${height}%` }}
                  />
                </div>
              )
            )}
          </div>

          <div className="mt-3 flex justify-between text-[11px] text-slate-400">
            <span>06:00</span>
            <span>09:00</span>
            <span>12:00</span>
            <span>15:00</span>
            <span>18:00</span>
          </div>
        </div>

        {/* Plant health */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-950">
          <h2 className="font-semibold text-slate-900 dark:text-white">
            Plant Health
          </h2>

          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Current panel status
          </p>

          <div className="mx-auto mt-8 flex h-44 w-44 items-center justify-center rounded-full border-[22px] border-green-400">
            <div className="text-center">
              <p className="text-3xl font-bold text-slate-900 dark:text-white">
                96%
              </p>

              <p className="text-xs text-slate-500 dark:text-slate-400">
                Healthy
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {[
              ["Active", "24", "bg-green-500"],
              ["Warning", "1", "bg-amber-500"],
              ["Fault", "0", "bg-red-500"],
              ["Offline", "0", "bg-slate-400"],
            ].map(([label, count, color]) => (
              <div
                key={label}
                className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className={`h-2.5 w-2.5 rounded-full ${color}`} />
                  <span className="text-slate-600 dark:text-slate-400">
                    {label}
                  </span>
                </div>

                <span className="font-semibold text-slate-900 dark:text-white">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Recent panels */}
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm dark:border-slate-800 dark:bg-slate-950">
        <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 dark:border-slate-800">
          <div>
            <h2 className="font-semibold text-slate-900 dark:text-white">
              Panel Performance
            </h2>

            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Latest simulated panel readings
            </p>
          </div>

          <a
            href="/panels"
            className="text-sm font-semibold text-amber-600 hover:text-amber-700 dark:text-amber-400"
          >
            View all
          </a>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="bg-slate-50 text-xs uppercase text-slate-500 dark:bg-slate-900 dark:text-slate-400">
              <tr>
                <th className="px-6 py-3">Panel</th>
                <th className="px-6 py-3">Location</th>
                <th className="px-6 py-3">Power</th>
                <th className="px-6 py-3">Efficiency</th>
                <th className="px-6 py-3">Temperature</th>
                <th className="px-6 py-3">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {recentPanels.map((panel) => (
                <tr
                  key={panel.id}
                  className="transition hover:bg-slate-50 dark:hover:bg-slate-900"
                >
                  <td className="px-6 py-4 font-semibold text-slate-900 dark:text-white">
                    {panel.id}
                  </td>

                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                    {panel.location}
                  </td>

                  <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
                    {panel.power}
                  </td>

                  <td className="px-6 py-4 font-medium text-slate-700 dark:text-slate-300">
                    {panel.efficiency}
                  </td>

                  <td className="px-6 py-4 text-slate-500 dark:text-slate-400">
                    {panel.temperature}
                  </td>

                  <td className="px-6 py-4">
                    <StatusBadge status={panel.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;