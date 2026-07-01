import React, { Suspense } from "react";
import { Route } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout/AdminLayout";
import RuleManagement  from "../features/rules/pages/RuleManagement";
import Calculation from "../features/calculation/pages/Calculation";

export const routes = [
  {
    path: "/",
    element: <AdminLayout />,
    children: [
      {
        index: true,
        element: <RuleManagement />,
      },
      {
        path: "rules",
        element: <RuleManagement />,
      },
      {
        path: "calculation",
        element: <Calculation />,
      },
    ],
  },
  {
    path: "*",
    element: <h2>404 - Page Not Found</h2>,
  },
];
