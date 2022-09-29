import { Spin } from "antd";
import React from "react";
import NotFoundPage from "../components/NotFound";
import HomePage from "../features/home/page";

const routes = [
  {
    path: "/home",
    element: (
      <React.Suspense
        fallback={
          <Spin style={{ width: "100vw", height: "100vh" }}>Loading...</Spin>
        }
      >
        <HomePage />
      </React.Suspense>
    ),
  },
  { path: "*", element: <NotFoundPage /> },
];

export default routes;
