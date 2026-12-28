import { PlusOutlined } from "@ant-design/icons";
import { Alert, Button, ConfigProvider, Table } from "antd";
import { adminAlert, adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

const columns = [
  { title: "Vai trò", dataIndex: "name", key: "name", align: "center" },
  { title: "Mô tả", dataIndex: "description", key: "description", align: "center" },
  {
    title: "Tài khoản",
    dataIndex: "accountCount",
    key: "accountCount",
    align: "center",
  },
  {
    title: "Số quyền",
    dataIndex: "permissionCount",
    key: "permissionCount",
    align: "center",
  },
  { title: "Quản lý bởi", dataIndex: "managedBy", key: "managedBy", align:"center" },
  { title: "Thao tác", key: "actions", align: "center" },
];

function Role() {
  return (
    <ConfigProvider theme={adminTheme} alert={adminAlert}>
      <div className="role">
        <PageHeader
          title="Vai trò & quyền"
          description="Mỗi vai trò là một bộ quyền dùng chung cho nhiều tài khoản."
          actions={
            <Button type="primary" icon={<PlusOutlined />}>
              Tạo vai trò
            </Button>
          }
        />

        <div className="role__panel">
          <Table
            columns={columns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có vai trò" }}
            pagination={false}
            scroll={{ x: 900 }}
          />
        </div>

        <Alert
          type="info"
          showIcon
          title="Thứ bậc quyền: Superadmin → Quản lý cửa hàng → Nhân viên. Cấp dưới không thể sửa quyền của cấp trên hoặc cấp quyền mình không có."
        />
      </div>
    </ConfigProvider>
  );
}

export default Role;
