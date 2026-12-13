import {
  BrowserRouter,
  Navigate,
  Route,
  Routes,
} from "react-router-dom";

import AppLayout from "../layouts/AppLayout";
import Dashboard from "../pages/Dashboard";
import ModulePage from "../pages/ModulePage";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route
            path="/"
            element={<Navigate to="/dashboard" replace />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/plant"
            element={
              <ModulePage
                title="Plant Overview"
                description="Plant-level performance, capacity, availability and health monitoring."
              />
            }
          />

          <Route
            path="/panels"
            element={
              <ModulePage
                title="Panel Monitoring"
                description="Monitor individual solar panels, performance metrics and panel status."
              />
            }
          />

          <Route
            path="/energy"
            element={
              <ModulePage
                title="Energy Generation"
                description="Analyze hourly, daily, weekly and monthly energy generation."
              />
            }
          />

          <Route
            path="/consumption"
            element={
              <ModulePage
                title="Energy Consumption"
                description="Track generated, consumed, exported, imported and net energy."
              />
            }
          />

          <Route
            path="/cleaning"
            element={
              <ModulePage
                title="Cleaning"
                description="Monitor dust levels, cleaning schedules and cleaning history."
              />
            }
          />

          <Route
            path="/maintenance"
            element={
              <ModulePage
                title="Maintenance"
                description="Manage maintenance tasks, priorities, technicians and completion status."
              />
            }
          />

          <Route
            path="/alerts"
            element={
              <ModulePage
                title="Alerts"
                description="Monitor performance, temperature, cleaning and maintenance alerts."
              />
            }
          />

          <Route
            path="/weather"
            element={
              <ModulePage
                title="Weather"
                description="View simulated weather conditions and solar irradiance."
              />
            }
          />

          <Route
            path="/reports"
            element={
              <ModulePage
                title="Reports"
                description="Generate daily, weekly, monthly, yearly and performance reports."
              />
            }
          />

          <Route
            path="/users"
            element={
              <ModulePage
                title="User Management"
                description="Manage users, roles and account status."
              />
            }
          />

          <Route
            path="/settings"
            element={
              <ModulePage
                title="Settings"
                description="Configure application preferences and system settings."
              />
            }
          />

          <Route
            path="*"
            element={<Navigate to="/dashboard" replace />}
          />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;