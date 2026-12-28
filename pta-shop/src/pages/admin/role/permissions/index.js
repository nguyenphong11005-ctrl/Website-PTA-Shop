import { WarningOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Form, Input } from "antd";
import { Link, useNavigate, useParams } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import PermissionTable from "../../../../shared/components/PermissionTable/PermissionTable";
import { ROLES } from "../../../../shared/const/roles";
import usePermission from "../../../../shared/hooks/usePermission";

function RolePermissions() {
  const { id } = useParams();
  const { can } = usePermission();
  const navigate = useNavigate();
  // Vai trò đang sửa (không phải vai trò người dùng) là quản lý thì có thêm cảnh báo
  const isManagerRole = id === ROLES.MANAGER;

  return (
    <div className="admin-role-permissions">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/role">Vai trò & quyền</Link> / —
          </>
        }
        title="Phân quyền: —"
        description={
          isManagerRole
            ? "Đây cũng là mức quyền tối đa mà quản lý có thể cấp cho nhân viên."
            : "Áp dụng cho — tài khoản đang dùng vai trò này."
        }
        actions={
          <>
            <Button onClick={() => navigate("/admin/role")}>Hủy</Button>
            {can("staff.grant") && <Button type="primary">Lưu thay đổi</Button>}
          </>
        }
      />

      <div className="admin-stack">
        <Card>
          <Form layout="vertical" component="div">
            <div className="admin-form-grid">
              <Form.Item label="Tên vai trò" required style={{ marginBottom: 0 }}>
                <Input placeholder="—" />
              </Form.Item>
              <Form.Item label="Mô tả" style={{ marginBottom: 0 }}>
                <Input placeholder="—" />
              </Form.Item>
            </div>
          </Form>
        </Card>

        {isManagerRole && (
          <Alert
            type="warning"
            showIcon
            icon={<WarningOutlined />}
            title="Bỏ một quyền ở đây sẽ thu hồi quyền đó ở mọi nhân viên bên dưới." />
        )}

        <PermissionTable />
      </div>
    </div>
  );
}

export default RolePermissions;
