import { ReloadOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Breadcrumb, Button, ConfigProvider, Table } from "antd";
import { Link } from "react-router";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

const breadcrumbItems = [
  { title: <Link to="/admin/account">Tài khoản quản trị</Link> },
  { title: "Tên tài khoản" },
];

const columns = [
  { title: "Chức năng", dataIndex: "feature", key: "feature" },
  { title: "Xem", dataIndex: "view", key: "view", align: "center" },
  { title: "Thêm", dataIndex: "create", key: "create", align: "center" },
  { title: "Sửa", dataIndex: "edit", key: "edit", align: "center" },
  { title: "Xóa / Hủy", dataIndex: "remove", key: "remove", align: "center" },
  { title: "Duyệt", dataIndex: "approve", key: "approve", align: "center" },
  { title: "Xuất file", dataIndex: "export", key: "export", align: "center" },
  { title: "Phân quyền", dataIndex: "assign", key: "assign", align: "center" },
  { title: "Tất cả", dataIndex: "all", key: "all", align: "center" },
];

function AccountPermissions() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="account-permissions">
        <Breadcrumb
          className="account-permissions__breadcrumb"
          items={breadcrumbItems}
        />

        <PageHeader
          title="Quyền của tài khoản"
          description="Bắt đầu từ vai trò gốc, sau đó thêm hoặc bớt cho riêng tài khoản này."
          actions={
            <>
              <Button>Hủy</Button>
              <Button type="primary">Lưu quyền</Button>
            </>
          }
        />

        <div className="account-permissions__summary">
          <div className="account-permissions__account">
            <Avatar icon={<UserOutlined />} />
            <div>
              <span className="account-permissions__value">Tên tài khoản</span>
              <span className="account-permissions__label">Email</span>
            </div>
          </div>
          <div>
            <span className="account-permissions__label">Vai trò gốc</span>
            <span className="account-permissions__value">—</span>
          </div>
          <div>
            <span className="account-permissions__label">Khác với vai trò</span>
            <span className="account-permissions__value">—</span>
          </div>
          <Button icon={<ReloadOutlined />}>Trả về theo vai trò</Button>
        </div>

        <div className="account-permissions__panel">
          <Table
            columns={columns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có chức năng" }}
            pagination={false}
            scroll={{ x: 900 }}
          />
        </div>
      </div>
    </ConfigProvider>
  );
}

export default AccountPermissions;
