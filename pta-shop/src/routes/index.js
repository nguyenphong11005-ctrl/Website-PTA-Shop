import ClientLayout from "../layouts/clients";
import AdminLayout from "../layouts/admin";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/customer/HomePage";
import LoginAdmin from "../pages/admin/super-admin/login";
import Accounts from "../pages/admin/super-admin/accounts";
import Role from "../pages/admin/super-admin/role";
import AccountPermissions from "../pages/admin/super-admin/accountPermissions";
import InfoWeb from "../pages/admin/super-admin/info";
import InfoPayment from "../pages/admin/super-admin/payment";
import Delivery from "../pages/admin/super-admin/delivery";
import Security from "../pages/admin/super-admin/security";
import Dashboard from "../pages/admin/super-admin/dashboard";
import Revenue from "../pages/admin/super-admin/revenue";
import { managerRoutes } from "../pages/admin/manager/routes";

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

  //super-admin
  {
    path: "/super-admin",
    element: <AdminLayout />,
    children: [
      { index: true, element: <Dashboard /> },
      { path: "*", element: <NotFound /> },
      {
        path:"/super-admin/dashboard",
        element: <Dashboard />
      },
      {
        path:"/super-admin/revenue",
        element: <Revenue />
      },
      {
        path:"/super-admin/account",
        element: <Accounts />
      },
      {
        path:"/super-admin/account/:id/permissions",
        element: <AccountPermissions />
      },
      {
        path:"/super-admin/role",
        element: <Role />
      },
      {
        path:"/super-admin/info",
        element: <InfoWeb />
      },
      {
        path:"/super-admin/payment",
        element: <InfoPayment />
      },
      {
        path:"/super-admin/delivery",
        element: <Delivery />
      },
      {
        path:"/super-admin/security",
        element: <Security />
      }
    ],
  },
  //end super-admin

  //manager: thêm trang trong pages/admin/manager/routes.js
  {
    path: "/manager",
    element: <AdminLayout area="store" />,
    children: managerRoutes,
  },
  //end manager
  
];
