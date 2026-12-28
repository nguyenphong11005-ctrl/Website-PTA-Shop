export const ROLES = {
  CUSTOMER: "customer",
  SALES: "sales",
  CUSTOMER_SERVICE: "customer_service",
  MARKETING: "marketing",
  CONTENT: "content",
  WAREHOUSE: "warehouse",
  MANAGER: "manager",
  OWNER: "owner",
  SUPER_ADMIN: "super_admin",
};

export const ROLE_LABELS = {
  [ROLES.SUPER_ADMIN]: "Superadmin",
  [ROLES.MANAGER]: "Quản lý cửa hàng",
  [ROLES.SALES]: "Nhân viên bán hàng",
  [ROLES.WAREHOUSE]: "Nhân viên kho",
  [ROLES.CUSTOMER_SERVICE]: "Nhân viên CSKH",
  [ROLES.CONTENT]: "Nhân viên nội dung",
};
