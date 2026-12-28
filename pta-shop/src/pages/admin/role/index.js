import { CopyOutlined, DeleteOutlined, InfoCircleOutlined, KeyOutlined, LockOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, Table } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import RoleFormModal from "./RoleFormModal";

function Role() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [isAdding, setIsAdding] = useState(false);

  // Vai trò hệ thống không sửa được
  const getActions = (role) =>
    role.isSystem
      ? [{ key: "locked", label: "Vai trò cố định", icon: <LockOutlined />, disabled: true }]
      : [
          can("staff.grant") && {
            key: "grant",
            label: "Phân quyền",
            icon: <KeyOutlined />,
            onClick: () => navigate(`/admin/role/${role.id}/permissions`),
          },
          can("staff.create") && { key: "copy", label: "Nhân bản", icon: <CopyOutlined /> },
          can("staff.delete") && { key: "delete", label: "Xóa", icon: <DeleteOutlined />, danger: true },
        ].filter(Boolean);

  const columns = [
    { title: "Vai trò", dataIndex: "name", key: "name" },
    { title: "Mô tả", dataIndex: "description", key: "description" },
    { title: "Tài khoản", dataIndex: "accountCount", key: "accountCount", align: "right" },
    { title: "Số quyền", dataIndex: "permissionCount", key: "permissionCount", align: "right" },
    { title: "Quản lý bởi", dataIndex: "managedBy", key: "managedBy" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, role) => <RowActions actions={getActions(role)} />,
    },
  ];

  return (
    <div className="admin-roles">
      <PageHeader
        title="Vai trò & quyền"
        description="Mỗi vai trò là một bộ quyền dùng chung cho nhiều tài khoản."
        actions={
          can("staff.create") && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAdding(true)}>
              Tạo vai trò
            </Button>
          )
        }
      />

      <div className="admin-stack">
        <Card styles={{ body: { padding: 0 } }}>
          <Table columns={columns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 900 }} />
        </Card>

        <div className="admin-note">
          <InfoCircleOutlined />
          <span>
            Thứ bậc quyền: Superadmin → Quản lý cửa hàng → Nhân viên. Cấp dưới không thể sửa quyền của cấp trên hoặc
            cấp quyền mình không có.
          </span>
        </div>
      </div>

      <RoleFormModal open={isAdding} onClose={() => setIsAdding(false)} />
    </div>
  );
}

export default Role;
