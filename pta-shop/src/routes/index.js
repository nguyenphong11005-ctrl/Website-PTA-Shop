import ClientLayout from "../layouts/clients";
import AdminLayout from "../layouts/admin";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/customer/HomePage";
import LoginAdmin from "../pages/admin/ops/login";
import Accounts from "../pages/admin/ops/accounts";
import Role from "../pages/admin/ops/role";
import AccountPermissions from "../pages/admin/ops/accountPermissions";
import InfoWeb from "../pages/admin/ops/info";
import InfoPayment from "../pages/admin/ops/payment";
import Delivery from "../pages/admin/ops/delivery";
import Security from "../pages/admin/ops/security";
import Dashboard from "../pages/admin/ops/dashboard";
import Revenue from "../pages/admin/ops/revenue";

export const routes = [
  // Trang đăng nhập đứng riêng, không dùng khung quản trị
  { path: "/admin/login", element: <LoginAdmin /> },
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
      { index: true, element: <Dashboard /> },
      { path: "*", element: <NotFound /> },
      {
        path:"/admin/dashboard",
        element: <Dashboard />
      },
      {
        path:"/admin/revenue",
        element: <Revenue />
      },
      {
        path:"/admin/account",
        element: <Accounts />
      },
      {
        path:"/admin/account/:id/permissions",
        element: <AccountPermissions />
      },
      {
        path:"/admin/role",
        element: <Role />
      },
      {
        path:"/admin/info",
        element: <InfoWeb />
      },
      {
        path:"/admin/payment",
        element: <InfoPayment />
      },
      {
        path:"/admin/delivery",
        element: <Delivery />
      },
      {
        path:"/admin/security",
        element: <Security />
      }
    ],
  },
];
