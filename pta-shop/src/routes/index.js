import { Navigate } from "react-router";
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
import Products from "../pages/admin/products";
import ProductForm from "../pages/admin/products/form";
import Categories from "../pages/admin/categories";
import Inventory from "../pages/admin/inventory";
import InventoryReceipt from "../pages/admin/inventory/receipt";
import Orders from "../pages/admin/orders";
import OrderDetail from "../pages/admin/orders/detail";
import Shipments from "../pages/admin/shipments";
import Returns from "../pages/admin/returns";
import ReturnDetail from "../pages/admin/returns/detail";
import Transactions from "../pages/admin/transactions";
import Promotions from "../pages/admin/promotions";
import Customers from "../pages/admin/customers";
import CustomerDetail from "../pages/admin/customers/detail";
import Chat from "../pages/admin/chat";
import Reviews from "../pages/admin/reviews";
import Contents from "../pages/admin/contents";
import ContentForm from "../pages/admin/contents/form";
import Website from "../pages/admin/website";
import RolePermissions from "../pages/admin/role/permissions";
import AuditLog from "../pages/admin/auditLog";
import ComingSoon from "../shared/components/ComingSoon/ComingSoon";
import RequirePermission from "../shared/components/RequirePermission/RequirePermission";

// Trang nào làm xong thì thay ComingSoon bằng component của trang đó
const comingSoon = (title) => <ComingSoon title={title} />;

const adminPages = [
  { path: "revenue", permission: "report.view", element: <Revenue /> },
  { path: "orders", permission: "order.view", element: <Orders /> },
  { path: "orders/:id", permission: "order.view", element: <OrderDetail /> },
  { path: "shipments", permission: "shipment.view", element: <Shipments /> },
  { path: "returns", permission: "return.view", element: <Returns /> },
  { path: "returns/:id", permission: "return.view", element: <ReturnDetail /> },
  { path: "transactions", permission: "transaction.view", element: <Transactions /> },
  { path: "products", permission: "product.view", element: <Products /> },
  { path: "products/new", permission: "product.create", element: <ProductForm /> },
  { path: "products/:id", permission: "product.view", element: <ProductForm /> },
  { path: "categories", permission: "category.view", element: <Categories /> },
  { path: "inventory", permission: "stock.view", element: <Inventory /> },
  { path: "inventory/receipts/:id", permission: "stock.view", element: <InventoryReceipt /> },
  { path: "promotions", permission: "promotion.view", element: <Promotions /> },
  { path: "customers", permission: "customer.view", element: <Customers /> },
  { path: "customers/:id", permission: "customer.view", element: <CustomerDetail /> },
  { path: "chat", permission: "chat.view", element: <Chat /> },
  { path: "reviews", permission: "review.view", element: <Reviews /> },
  { path: "contents", permission: "content.view", element: <Contents /> },
  { path: "contents/new", permission: "content.create", element: <ContentForm /> },
  { path: "contents/:id", permission: "content.view", element: <ContentForm /> },
  { path: "website", permission: "banner.view", element: <Website /> },
  { path: "account", permission: "staff.view", element: <Accounts /> },
  { path: "account/:id/permissions", permission: "staff.grant", element: <AccountPermissions /> },
  { path: "role", permission: "staff.view", element: <Role /> },
  { path: "role/:id/permissions", permission: "staff.grant", element: <RolePermissions /> },
  { path: "audit-log", permission: "audit_log.view", element: <AuditLog /> },
  { path: "info", permission: "store_config.view", element: <InfoWeb /> },
  { path: "payment", permission: "bank_account.view", element: <InfoPayment /> },
  { path: "delivery", permission: "store_config.view", element: <Delivery /> },
  { path: "security", permission: "security.view", element: <Security /> },
  { path: "profile", element: comingSoon("Hồ sơ cá nhân") },
];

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
      { path: "dashboard", element: <Navigate to="/admin" replace /> },
      ...adminPages.map(({ path, permission, element }) => ({
        path,
        element: <RequirePermission permission={permission}>{element}</RequirePermission>,
      })),
      { path: "*", element: <NotFound /> },
    ],
  },
  // Hết khu quản trị
];
