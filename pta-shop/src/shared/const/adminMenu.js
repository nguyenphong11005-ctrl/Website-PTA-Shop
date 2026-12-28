import { Menu } from "antd";
import { Link, useLocation } from "react-router";
import {
  ApartmentOutlined,
  AppstoreOutlined,
  BankOutlined,
  BarChartOutlined,
  CarOutlined,
  CreditCardOutlined,
  DatabaseOutlined,
  FileTextOutlined,
  InboxOutlined,
  LayoutOutlined,
  MessageOutlined,
  RollbackOutlined,
  SettingOutlined,
  SkinOutlined,
  StarOutlined,
  TagOutlined,
  TeamOutlined,
  UserSwitchOutlined,
} from "@ant-design/icons";
import usePermission from "../hooks/usePermission";

// Menu khu cửa hàng. Thiếu quyền trong permission thì mục đó tự ẩn.
const storeGroups = [
  {
    items: [
      { path: "/manager", label: "Tổng quan", icon: <AppstoreOutlined /> },
      {
        path: "/manager/revenue",
        label: "Báo cáo doanh thu",
        icon: <BarChartOutlined />,
        permission: "report.view",
      },
    ],
  },
  {
    label: "Bán hàng",
    items: [
      {
        path: "/manager/orders",
        label: "Đơn hàng",
        icon: <InboxOutlined />,
        permission: "order.view",
      },
      {
        path: "/manager/shipments",
        label: "Vận đơn",
        icon: <CarOutlined />,
        permission: "shipment.view",
      },
      {
        path: "/manager/returns",
        label: "Hoàn hàng",
        icon: <RollbackOutlined />,
        permission: "return.view",
      },
      {
        path: "/manager/transactions",
        label: "Giao dịch ngân hàng",
        icon: <BankOutlined />,
        permission: "transaction.view",
      },
    ],
  },
  {
    label: "Hàng hóa",
    items: [
      {
        path: "/manager/products",
        label: "Sản phẩm",
        icon: <SkinOutlined />,
        permission: "product.view",
      },
      {
        path: "/manager/categories",
        label: "Danh mục",
        icon: <ApartmentOutlined />,
        permission: "category.view",
      },
      {
        path: "/manager/inventory",
        label: "Tồn kho",
        icon: <DatabaseOutlined />,
        permission: "stock.view",
      },
      {
        path: "/manager/promotions",
        label: "Khuyến mãi",
        icon: <TagOutlined />,
        permission: "promotion.view",
      },
    ],
  },
  {
    label: "Khách hàng",
    items: [
      {
        path: "/manager/customers",
        label: "Khách hàng",
        icon: <TeamOutlined />,
        permission: "customer.view",
      },
      {
        path: "/manager/chat",
        label: "Chat hỗ trợ",
        icon: <MessageOutlined />,
        permission: "chat.view",
      },
      {
        path: "/manager/reviews",
        label: "Đánh giá",
        icon: <StarOutlined />,
        permission: "review.view",
      },
    ],
  },
  {
    label: "Website",
    items: [
      {
        path: "/manager/contents",
        label: "Trang nội dung",
        icon: <FileTextOutlined />,
        permission: "content.view",
      },
      {
        path: "/manager/website",
        label: "Banner & chân trang",
        icon: <LayoutOutlined />,
        permission: "banner.view",
      },
    ],
  },
  {
    label: "Quản trị",
    items: [
      {
        path: "/manager/staff",
        label: "Nhân viên & phân quyền",
        icon: <UserSwitchOutlined />,
        permission: "staff.view",
      },
      {
        path: "/manager/store-config",
        label: "Cấu hình cửa hàng",
        icon: <SettingOutlined />,
        permission: "store_config.view",
      },
      {
        path: "/manager/bank-accounts",
        label: "Tài khoản ngân hàng",
        icon: <CreditCardOutlined />,
        permission: "bank_account.view",
      },
    ],
  },
];

const getStoreItems = (can) =>
  storeGroups.flatMap((group) => {
    const children = group.items
      .filter((item) => can(item.permission))
      .map((item) => ({
        key: item.path,
        icon: item.icon,
        label: <Link to={item.path}>{item.label}</Link>,
      }));
    if (children.length === 0 || !group.label) return children;
    return [{ type: "group", key: group.label, label: group.label, children }];
  });

// Trang con như /manager/orders/12 vẫn sáng mục Đơn hàng
const getSelectedStoreKey = (pathname) =>
  storeGroups
    .flatMap((group) => group.items)
    .map((item) => item.path)
    .filter((path) => path !== "/manager" && `${pathname}/`.startsWith(`${path}/`))[0] ??
  (pathname.replace(/\/$/, "") === "/manager" ? "/manager" : "");


function MenuSider({ area = "system" }) {
  const { can } = usePermission();
  const { pathname } = useLocation();

  const superAdminItems = [
    {
      label: "Dashboard",
      icon: <AppstoreOutlined />,
      key: "/super-admin",
      children: [
        {
          label: <Link to="/super-admin/dashboard">Tổng quan hệ thống</Link>,
          key: "dashboard",
        },
        {
          label: <Link to="/super-admin/revenue">Báo cáo doanh thu</Link>,
          key: "revenue",
        },
      ],
    },
    {
      label: "Tài khoản và quyền",
      icon: <TeamOutlined />,
      children: [
        {
          label: <Link to="/super-admin/account">Tài khoản quản trị</Link>,
          key: "/super-admin/account"
        },
        {
          label: <Link to="/super-admin/role">Vai trò & quyền</Link>,
          key: "/super-admin/role"
        },
      ],
    },

    {
      label: "Cấu hình hệ thống",
      icon: <SettingOutlined />,
      children: [
        {
          label: <Link to="/super-admin/info">Thông tin & Hotline</Link>,
          key: "/super-admin/info"
        },
        {
          label: <Link to="/super-admin/payment">Ngân hàng & Thanh toán</Link>,
          key: "/super-admin/payment"
        },
        {
          label: <Link to="/super-admin/delivery">Vận chuyển</Link>,
          key: "/super-admin/delivery"
        },
        {
          label: <Link to="/super-admin/security">Bảo mật</Link>,
          key: "/super-admin/security"
        },
      ],
    },
  ];


  if (area === "store") {
    return (
      <Menu
        mode="inline"
        inlineIndent={10}
        items={getStoreItems(can)}
        selectedKeys={[getSelectedStoreKey(pathname)]}
      />
    );
  }

  return (
    <Menu
      mode="inline"
      items={superAdminItems}
      defaultSelectedKeys={["dashboard"]}
      defaultOpenKeys={["dashboard"]}
    />
  );
}
export default MenuSider;
