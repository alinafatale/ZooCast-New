import { createBrowserRouter } from "react-router-dom";

import { Login } from "./components/Login";

import { DashboardLayout } from "./components/staff/DashboardLayout";
import { DashboardOverview } from "./components/staff/DashboardOverview";
import { HistoricalData } from "./components/staff/HistoricalData";
import { AlertsNotifications } from "./components/staff/AlertsNotifications";
import { WeatherReports } from "./components/staff/WeatherReports";

import { Dashboard } from "./components/admin/Dashboard";

import { HistoricalLogger } from "./components/HistoricalLogger";

import { Landing } from "./components/Landing";

export const router = createBrowserRouter([

  {
    path: "/",
    element: <Landing />,
  },

  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/dashboard",
    Component: () => (
      <>
        <HistoricalLogger />
        <DashboardLayout />
      </>
    ),

    children: [
      { index: true, Component: DashboardOverview },
      { path: "historical", Component: HistoricalData },
      { path: "alerts", Component: AlertsNotifications },
      { path: "reports", Component: WeatherReports },
    ],
  },

  {
    path: "/admin",
    Component: () => <Dashboard onLogout={() => {}} />,
  },
]);