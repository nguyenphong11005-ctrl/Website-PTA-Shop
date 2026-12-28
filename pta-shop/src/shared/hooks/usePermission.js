import { ROLE_PERMISSIONS } from "../const/permissions";
import { ROLES } from "../const/roles";

// Chưa có đăng nhập nên tạm dùng vai trò Superadmin. Đổi sang ROLES.MANAGER, ROLES.SALES...
// để xem giao diện của vai trò khác. Khi có đăng nhập, lấy vai trò và quyền từ tài khoản.
const CURRENT_ROLE = ROLES.SUPER_ADMIN;

// Ví dụ: const { can } = usePermission(); can("order.delete") && <Button danger>Hủy đơn</Button>
function usePermission() {
  const permissions = ROLE_PERMISSIONS[CURRENT_ROLE] ?? [];
  const can = (permission) => !permission || permissions.includes(permission);

  return { can, role: CURRENT_ROLE };
}

export default usePermission;
