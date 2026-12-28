import { ROLES } from "./roles";

// Mã quyền theo mẫu chức_năng.hành_động, ví dụ order.approve
export const PERMISSION_ACTIONS = [
  { key: "view", label: "Xem" },
  { key: "create", label: "Thêm" },
  { key: "update", label: "Sửa" },
  { key: "delete", label: "Xóa / Hủy" },
  { key: "approve", label: "Duyệt" },
  { key: "export", label: "Xuất file" },
  { key: "grant", label: "Phân quyền" },
];

export const PERMISSION_GROUPS = [
  {
    label: "Tổng quan",
    features: [{ key: "report", label: "Báo cáo doanh thu", actions: ["view", "export"] }],
  },
  {
    label: "Bán hàng",
    features: [
      {
        key: "order",
        label: "Đơn hàng",
        actions: ["view", "update", "delete", "approve", "export"],
      },
      {
        key: "shipment",
        label: "Vận đơn",
        actions: ["view", "create", "update", "delete", "export"],
      },
      { key: "return", label: "Hoàn hàng", actions: ["view", "update", "approve", "export"] },
      { key: "transaction", label: "Giao dịch ngân hàng", actions: ["view", "approve", "export"] },
    ],
  },
  {
    label: "Hàng hóa",
    features: [
      {
        key: "product",
        label: "Sản phẩm",
        actions: ["view", "create", "update", "delete", "export"],
      },
      { key: "category", label: "Danh mục", actions: ["view", "create", "update", "delete"] },
      {
        key: "stock",
        label: "Tồn kho",
        actions: ["view", "create", "update", "approve", "export"],
      },
      { key: "promotion", label: "Khuyến mãi", actions: ["view", "create", "update", "delete"] },
    ],
  },
  {
    label: "Khách hàng",
    features: [
      {
        key: "customer",
        label: "Khách hàng",
        actions: ["view", "create", "update", "delete", "export"],
      },
      { key: "chat", label: "Chat hỗ trợ", actions: ["view", "create"] },
      { key: "review", label: "Đánh giá", actions: ["view", "delete", "approve"] },
    ],
  },
  {
    label: "Website",
    features: [
      { key: "content", label: "Trang nội dung", actions: ["view", "create", "update", "delete"] },
      {
        key: "banner",
        label: "Banner & chân trang",
        actions: ["view", "create", "update", "delete"],
      },
    ],
  },
  {
    label: "Quản trị",
    features: [
      {
        key: "staff",
        label: "Nhân viên & phân quyền",
        actions: ["view", "create", "update", "delete", "grant"],
      },
      { key: "store_config", label: "Cấu hình cửa hàng", actions: ["view", "update"] },
      { key: "bank_account", label: "Tài khoản ngân hàng", actions: ["view", "update"] },
    ],
  },
];

// Chỉ Superadmin có, không hiện trong bảng phân quyền
export const SYSTEM_FEATURES = [
  {
    key: "manager_account",
    label: "Tài khoản quản trị",
    actions: ["view", "create", "update", "delete", "grant"],
  },
  {
    key: "role",
    label: "Vai trò & quyền",
    actions: ["view", "create", "update", "delete", "grant"],
  },
  { key: "audit_log", label: "Nhật ký hoạt động", actions: ["view", "export"] },
  { key: "security", label: "Bảo mật", actions: ["view", "update"] },
];

const STORE_FEATURES = PERMISSION_GROUPS.flatMap((group) => group.features);

export const getFeatureCodes = (feature) =>
  feature.actions.map((action) => `${feature.key}.${action}`);

export const STORE_PERMISSIONS = STORE_FEATURES.flatMap(getFeatureCodes);

export const ALL_PERMISSIONS = [
  ...STORE_PERMISSIONS,
  ...SYSTEM_FEATURES.flatMap(getFeatureCodes),
];

export const getFeatureLabel = (permission) =>
  [...STORE_FEATURES, ...SYSTEM_FEATURES].find(
    (feature) => feature.key === permission.split(".")[0]
  )?.label ?? "trang này";

// Quyền mặc định của từng vai trò. Khi có backend, dùng danh sách quyền API trả về.
export const ROLE_PERMISSIONS = {
  [ROLES.SUPER_ADMIN]: ALL_PERMISSIONS,
  [ROLES.MANAGER]: STORE_PERMISSIONS.filter((code) => code !== "bank_account.update"),
  [ROLES.SALES]: [
    "order.view",
    "order.update",
    "order.approve",
    "shipment.view",
    "shipment.create",
    "shipment.update",
    "return.view",
    "product.view",
    "stock.view",
    "promotion.view",
    "customer.view",
    "customer.update",
    "chat.view",
    "chat.create",
  ],
  [ROLES.WAREHOUSE]: [
    "order.view",
    "shipment.view",
    "shipment.create",
    "shipment.update",
    "return.view",
    "product.view",
    "category.view",
    "stock.view",
    "stock.create",
    "stock.update",
  ],
  [ROLES.CUSTOMER_SERVICE]: [
    "order.view",
    "return.view",
    "return.update",
    "product.view",
    "customer.view",
    "customer.update",
    "chat.view",
    "chat.create",
    "review.view",
    "review.approve",
  ],
  [ROLES.CONTENT]: [
    "product.view",
    "promotion.view",
    "promotion.create",
    "promotion.update",
    "review.view",
    "content.view",
    "content.create",
    "content.update",
    "banner.view",
    "banner.update",
  ],
};
