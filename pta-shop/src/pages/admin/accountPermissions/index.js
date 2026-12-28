import { ReloadOutlined } from "@ant-design/icons";
import { Avatar, Button, Card } from "antd";
import { Link, useNavigate } from "react-router";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import PermissionTable from "../../../shared/components/PermissionTable/PermissionTable";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

function AccountPermissions() {
  const { can } = usePermission();
  const navigate = useNavigate();

  return (
    <div className="admin-account-permissions">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/account">Tài khoản quản trị</Link> / —
          </>
        }
        title="Quyền của —"
        description="Bắt đầu từ vai trò —, sau đó thêm hoặc bớt cho riêng tài khoản này."
        actions={
          <>
            <Button onClick={() => navigate("/admin/account")}>Hủy</Button>
            {can("staff.grant") && <Button type="primary">Lưu quyền</Button>}
          </>
        }
      />

      <div className="admin-stack">
        <Card>
          <div className="admin-account-permissions__summary">
            <div className="admin-account-permissions__account">
              <Avatar className="admin-person-avatar" size={36}>
                —
              </Avatar>
              <div>
                <div className="admin-strong">—</div>
                <div className="admin-muted admin-xs">—</div>
              </div>
            </div>
            <div>
              <div className="admin-muted admin-xs">Vai trò gốc</div>
              <div className="admin-strong">—</div>
            </div>
            <div>
              <div className="admin-muted admin-xs">Khác với vai trò</div>
              <div className="admin-strong">—</div>
            </div>
            <Button icon={<ReloadOutlined />}>Trả về theo vai trò</Button>
          </div>
        </Card>

        <PermissionTable />
      </div>
    </div>
  );
}

export default AccountPermissions;
