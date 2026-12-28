import ComingSoon from "../../../shared/components/ComingSoon/ComingSoon";
import RequirePermission from "../../../shared/components/RequirePermission/RequirePermission";
import NotFound from "../../NotFound";
import Orders from "./orders";

// Thêm trang manager ở đây. Làm xong trang nào thì thay ComingSoon bằng component của trang đó.
const pages = [
  { path: "revenue", permission: "report.view", element: <ComingSoon title="Báo cáo doanh thu" /> },
  { path: "orders", permission: "order.view", element: <Orders /> },
  { path: "shipments", permission: "shipment.view", element: <ComingSoon title="Vận đơn" /> },
  { path: "returns", permission: "return.view", element: <ComingSoon title="Hoàn hàng" /> },
  {
    path: "transactions",
    permission: "transaction.view",
    element: <ComingSoon title="Giao dịch ngân hàng" />,
  },
  { path: "products", permission: "product.view", element: <ComingSoon title="Sản phẩm" /> },
  { path: "categories", permission: "category.view", element: <ComingSoon title="Danh mục" /> },
  { path: "inventory", permission: "stock.view", element: <ComingSoon title="Tồn kho" /> },
  { path: "promotions", permission: "promotion.view", element: <ComingSoon title="Khuyến mãi" /> },
  { path: "customers", permission: "customer.view", element: <ComingSoon title="Khách hàng" /> },
  { path: "chat", permission: "chat.view", element: <ComingSoon title="Chat hỗ trợ" /> },
  { path: "reviews", permission: "review.view", element: <ComingSoon title="Đánh giá" /> },
  { path: "contents", permission: "content.view", element: <ComingSoon title="Trang nội dung" /> },
  { path: "website", permission: "banner.view", element: <ComingSoon title="Banner & chân trang" /> },
  { path: "staff", permission: "staff.view", element: <ComingSoon title="Nhân viên & phân quyền" /> },
  {
    path: "store-config",
    permission: "store_config.view",
    element: <ComingSoon title="Cấu hình cửa hàng" />,
  },
  {
    path: "bank-accounts",
    permission: "bank_account.view",
    element: <ComingSoon title="Tài khoản ngân hàng" />,
  },
  { path: "profile", element: <ComingSoon title="Hồ sơ cá nhân" /> },
];

export const managerRoutes = [
  { index: true, element: <ComingSoon title="Tổng quan" /> },
  ...pages.map(({ path, permission, element }) => ({
    path,
    element: <RequirePermission permission={permission}>{element}</RequirePermission>,
  })),
  { path: "*", element: <NotFound /> },
];
