// src/routes/AppRouter.jsx
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { lazy, Suspense } from "react";

// Layouts
import ProtectedRoute from "./ProtectedRoute";

// Pages publiques
import { LayoutUser } from "../user/components/LayoutUser";
import Home from "../user/pages/Home";
import About from "../user/pages/About";
import {FormationDetail} from "../user/pages/FormationDetail";
import Login from "../admin/pages/Login";
import FormationList from "../user/pages/FormationList";

// Lazy pour admin
const AdminLayout = lazy(() => import("../admin/components/AdminLayout"));
const Dashboard = lazy(() => import("../admin/pages/Dashboard"));
// const ManageFormations = lazy(() => import("../pages/admin/ManageFormations"));
// const Users = lazy(() => import("../pages/admin/Users"));

// Fallback pendant chargement
const Loading = () => <div className="text-center p-4">Chargement…</div>;
const NotFound = () => (
  <div style={{ textAlign: "center", padding: "2rem" }}>
    <h2>404 - Page non trouvée</h2>
    <p>La page que vous cherchez n'existe pas.</p>
  </div>
);
const router = createBrowserRouter([
  {
    path: "/",
    element: <LayoutUser />,
    children: [
      { index: true, element: <Home /> },
      { path: "about", element: <About /> },
      { path: "formations", element: <FormationList /> },
      { path: "formations/:id", element: <FormationDetail /> },
      { path: "*", element: <NotFound /> },
    ],
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    path: "/admin",
    element: (
      <Suspense fallback={<Loading />}>
        <ProtectedRoute>
          <AdminLayout />
        </ProtectedRoute>
      </Suspense>
    ),
    children: [
      {
        index: true,
        element: (
          <Suspense fallback={<Loading />}>
            <Dashboard />
          </Suspense>
        ),
      },
      // {
      //   path: "formations",
      //   element: (
      //     <Suspense fallback={<Loading />}>
      //       <ManageFormations />
      //     </Suspense>
      //   ),
      // },
      // {
      //   path: "users",
      //   element: (
      //     <Suspense fallback={<Loading />}>
      //       <Users />
      //     </Suspense>
      //   ),
      // },
    ],
  },
]);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
