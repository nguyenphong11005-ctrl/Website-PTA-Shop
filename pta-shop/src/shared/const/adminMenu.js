import { Menu } from "antd";
import { Link, useLocation } from "react-router";
import {
  ApartmentOutlined,
  AppstoreOutlined,
  BankOutlined,
  BarChartOutlined,
  CarOutlined,
  CreditCardOutlined,
  HomeOutlined,
  FileTextOutlined,
  HistoryOutlined,
  InboxOutlined,
  KeyOutlined,
  LayoutOutlined,
  MessageOutlined,
  RollbackOutlined,
  SafetyOutlined,
  SettingOutlined,
  SkinOutlined,
  StarOutlined,
  PercentageOutlined,
  TeamOutlined,
  TruckOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import usePermission from "../hooks/usePermission";

const HOME_PATH = "/admin";

// Nhóm đầu không có tên. Thiếu quyền trong permission thì mục đó tự ẩn.
const menuGroups = [
  {
    items: [
      { path: HOME_PATH, label: "Tổng quan", icon: <AppstoreOutlined /> },
      {
        path: "/admin/revenue",
        label: "Báo cáo doanh thu",
        icon: <BarChartOutlined />,
        permission: "report.view",
      },
    ],
  },
  {
    label: "Bán hàng",
    items: [
      { path: "/admin/orders", label: "Đơn hàng", icon: <InboxOutlined />, permission: "order.view" },
      { path: "/admin/shipments", label: "Vận đơn", icon: <CarOutlined />, permission: "shipment.view" },
      { path: "/admin/returns", label: "Hoàn hàng", icon: <RollbackOutlined />, permission: "return.view" },
      {
        path: "/admin/transactions",
        label: "Giao dịch ngân hàng",
        icon: <BankOutlined />,
        permission: "transaction.view",
      },
    ],
  },
  {
    label: "Hàng hóa",
    items: [
      { path: "/admin/products", label: "Sản phẩm", icon: <SkinOutlined />, permission: "product.view" },
      { path: "/admin/categories", label: "Danh mục", icon: <ApartmentOutlined />, permission: "category.view" },
      { path: "/admin/inventory", label: "Tồn kho", icon: <HomeOutlined />, permission: "stock.view" },
      { path: "/admin/promotions", label: "Khuyến mãi", icon: <PercentageOutlined />, permission: "promotion.view" },
    ],
  },
  {
    label: "Khách hàng",
    items: [
      { path: "/admin/customers", label: "Khách hàng", icon: <TeamOutlined />, permission: "customer.view" },
      { path: "/admin/chat", label: "Chat hỗ trợ", icon: <MessageOutlined />, permission: "chat.view" },
      { path: "/admin/reviews", label: "Đánh giá", icon: <StarOutlined />, permission: "review.view" },
    ],
  },
  {
    label: "Website",
    items: [
      { path: "/admin/contents", label: "Trang nội dung", icon: <FileTextOutlined />, permission: "content.view" },
      { path: "/admin/website", label: "Banner & chân trang", icon: <LayoutOutlined />, permission: "banner.view" },
    ],
  },
  {
    label: "Tài khoản & quyền",
    items: [
      { path: "/admin/account", label: "Tài khoản quản trị", icon: <UserSwitchOutlined />, permission: "staff.view" },
      { path: "/admin/role", label: "Vai trò & quyền", icon: <KeyOutlined />, permission: "staff.view" },
      {
        path: "/admin/audit-log",
        label: "Nhật ký hoạt động",
        icon: <HistoryOutlined />,
        permission: "audit_log.view",
      },
    ],
  },
  {
    label: "Cấu hình",
    items: [
      { path: "/admin/info", label: "Thông tin & hotline", icon: <SettingOutlined />, permission: "store_config.view" },
      {
        path: "/admin/payment",
        label: "Ngân hàng & thanh toán",
        icon: <CreditCardOutlined />,
        permission: "bank_account.view",
      },
      { path: "/admin/delivery", label: "Vận chuyển", icon: <TruckOutlined />, permission: "store_config.view" },
      { path: "/admin/security", label: "Bảo mật", icon: <SafetyOutlined />, permission: "security.view" },
    ],
  },
];

const getMenuItems = (can) =>
  menuGroups.flatMap((group) => {
    const children = group.items
      .filter((item) => can(item.permission))
      .map((item) => ({
        key: item.path,
        icon: item.icon,
        label: <Link to={item.path}>{item.label}</Link>,
      }));
    // Nhóm không còn mục nào thì ẩn cả tên nhóm
    if (children.length === 0 || !group.label) return children;
    return [{ type: "group", key: group.label, label: group.label, children }];
  });

// Trang con như /admin/orders/12 vẫn sáng mục Đơn hàng. Trang chủ chỉ sáng khi đúng /admin.
const getSelectedKey = (pathname) => {
  const path = pathname.replace(/\/+$/, "");
  const item = menuGroups
    .flatMap((group) => group.items)
    .find((item) =>
      item.path === HOME_PATH ? path === HOME_PATH : `${path}/`.startsWith(`${item.path}/`)
    );
  return item?.path;
};

function MenuSider() {
  const { can } = usePermission();
  const { pathname } = useLocation();
  const selectedKey = getSelectedKey(pathname);

  return (
    <Menu
      mode="inline"
      inlineIndent={10}
      styles={{ itemTitle: { padding: "12px 10px 4px 22px" } }}
      items={getMenuItems(can)}
      selectedKeys={selectedKey ? [selectedKey] : []}
    />
  );
}
export default MenuSider;
