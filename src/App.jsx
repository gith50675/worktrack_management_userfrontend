import React from "react";
import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";

import UserErrorPage from "./pages/UserErrorPage";
import UserDashboardPage from "./pages/UserDashboardPage";
import UserTasksPage from "./pages/UserTasksPage";
import UserTaskDetailsPage from "./pages/UserTaskDetailsPage";
import UserProjectPage from "./pages/UserProjectPage";
import UserProjectDetailsPage from "./pages/UserProjectDetailsPage";
import UserProductivityPage from "./pages/UserProductivityPage";
import UserNotificationPage from "./pages/UserNotificationPage";
import UserSettingsPage from "./pages/UserSettingsPage";
import UserKanbanPage from "./pages/UserKanbanPage";

import LayoutUser from "./components/userlayout/LayoutUser";
import UserAuthGuard from "./auth/UserAuthGuard";
import Login from "./components/login/Login";

import { Toaster } from "react-hot-toast";

const router = createBrowserRouter([
  {
    path: "/login",
    element: <Login />,
  },

  {
    path: "/",
    element: (
      <UserAuthGuard>
        <LayoutUser />
      </UserAuthGuard>
    ),
    errorElement: <UserErrorPage />,
    children: [
      { index: true, element: <UserDashboardPage /> },
      { path: "dashboard", element: <UserDashboardPage /> },

      { path: "task", element: <UserTasksPage /> },
      { path: "taskdetails/:id", element: <UserTaskDetailsPage /> },

      { path: "project", element: <UserProjectPage /> },
      { path: "projectdetails/:id", element: <UserProjectDetailsPage /> },

      { path: "productivity", element: <UserProductivityPage /> },
      { path: "notification", element: <UserNotificationPage /> },
      { path: "settings", element: <UserSettingsPage /> },
    ],
  },

  {
    path: "*",
    element: <Navigate to="/login" replace />,
  },
]);

const App = () => {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: 'rgba(15, 23, 42, 0.7)',
            backdropFilter: 'blur(20px) saturate(180%)',
            WebkitBackdropFilter: 'blur(20px) saturate(180%)',
            color: '#ffffff',
            borderRadius: '16px',
            padding: '16px 24px',
            fontFamily: "'Outfit', sans-serif",
            fontSize: '15px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            boxShadow: '0 8px 32px 0 rgba(0, 0, 0, 0.37)',
          },
          success: {
            style: {
              border: '1.5px solid rgba(139, 92, 246, 0.6)',
              boxShadow: '0 0 20px rgba(139, 92, 246, 0.3), inset 0 0 10px rgba(139, 92, 246, 0.2)',
            },
            iconTheme: {
              primary: '#e879f9',
              secondary: '#fff',
            },
          },
          error: {
            style: {
              border: '1.5px solid rgba(239, 68, 68, 0.6)',
              boxShadow: '0 0 20px rgba(239, 68, 68, 0.3), inset 0 0 10px rgba(239, 68, 68, 0.2)',
            },
            iconTheme: {
              primary: '#f87171',
              secondary: '#fff',
            },
          },
        }}
      />
      <RouterProvider router={router} />
    </>
  );
};

export default App;
