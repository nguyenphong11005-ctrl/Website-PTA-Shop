import ClientLayout from "../layouts/clients";
import AdminLayout from "../layouts/admin";
import NotFound from "../pages/NotFound";
import HomePage from "../pages/customer/HomePage";
import LoginAdmin from "../pages/admin/login";
import Accounts from "../pages/admin/accounts";
import Role from "../pages/admin/role";
import AccountPermissions from "../pages/admin/accountPermissions";
import InfoWeb from "../pages/admin/info";
import InfoPayment from "../pages/admin/payment";
import Delivery from "../pages/admin/delivery";
import Security from "../pages/admin/security";
import Dashboard from "../pages/admin/dashboard";
import Revenue from "../pages/admin/revenue";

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

  // Khu quản trị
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
  // Hết khu quản trị
  
];
