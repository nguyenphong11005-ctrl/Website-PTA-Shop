import { LockOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useNavigate } from "react-router";
import { getFeatureLabel } from "../../const/permissions";
import usePermission from "../../hooks/usePermission";
import EmptyState from "../EmptyState/EmptyState";
import PageHeader from "../PageHeader/PageHeader";

// Bọc quanh trang: thiếu quyền thì hiện màn "Không có quyền truy cập".
// Đây chỉ là phần giao diện, API vẫn phải tự kiểm tra quyền.
function RequirePermission({ permission, children }) {
  const { can } = usePermission();
  const navigate = useNavigate();

  if (can(permission)) return children;

  return (
    <>
      <PageHeader title="Không có quyền truy cập" description="Mã lỗi 403" />
      <EmptyState
        icon={<LockOutlined />}
        title="Bạn chưa được cấp quyền xem trang này"
        description={`Nếu cần dùng ${getFeatureLabel(permission)}, hãy nhờ Quản lý cửa hàng cấp quyền.`}
        action={
          <Button type="primary" onClick={() => navigate("/manager")}>
            Về trang tổng quan
          </Button>
        }
      />
    </>
  );
}

export default RequirePermission;
