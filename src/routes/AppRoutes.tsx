import {
  createRoutesFromElements,
  Route,
  RouterProvider,
  createBrowserRouter,
} from "react-router-dom";
import { AppLayout, ErrorBoundaryFallback } from "../components";
import Leetcode from "../leetcode";
import PSDS from "../psds";
import { PageNotFound } from "../components/PageNotFound";
import { ReactNode } from "react";

interface IRouteConfig {
  pathname: string;
  component: ReactNode;
}

const routeConfig: IRouteConfig[] = [
  {
    pathname: "/",
    component: <Leetcode />,
  },
  {
    pathname: "/leetcode",
    component: <Leetcode />,
  },
  {
    pathname: "/psds",
    component: <PSDS />,
  },
  {
    pathname: "/page-not-found",
    component: <PageNotFound />,
  },
  {
    pathname: "*",
    component: <PageNotFound />,
  },
];

export const AppRoutes: React.FC = () => {
  const routes = createRoutesFromElements(
    <Route path="/" element={<AppLayout />} errorElement={<ErrorBoundaryFallback />}>
      {routeConfig.map((route) => (
        <Route path={route.pathname} element={route.component} />
      ))}
    </Route>,
  );

  return <RouterProvider router={createBrowserRouter(routes)} />;
};
