import ClientLayout from "../layouts/clients";
import AdminLayout from "../layouts/admin";
import AdminHome from "../pages/AdminHome";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/customer/HomePage";

export const routes = [
  {
    path: "/",
    element: <ClientLayout />,
    children: [
      {
        path: "/",
        element: <HomePage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {
    path: "/admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <AdminHome /> },
      { path: "*", element: <NotFound /> },
    ],
  },
];
