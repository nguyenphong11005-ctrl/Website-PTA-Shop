import { PlusOutlined, SearchOutlined } from "@ant-design/icons";
import { Button, ConfigProvider, Input, Select, Table, Tabs } from "antd";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

// Số lượng đang để 0, sau này lấy từ dữ liệu
const renderTabLabel = (text) => (
  <>
    {text}
    <span className="accounts__count">0</span>
  </>
);

const tabs = [
  { key: "all", label: renderTabLabel("Tất cả") },
  { key: "manager", label: renderTabLabel("Quản lý cửa hàng") },
  { key: "staff", label: renderTabLabel("Nhân viên") },
  { key: "locked", label: renderTabLabel("Đã khóa") },
];

const columns = [
  { title: "Tài khoản", dataIndex: "account", key: "account" },
  { title: "Vai trò", dataIndex: "role", key: "role" },
  { title: "Quyền", dataIndex: "permission", key: "permission" },
  { title: "Trạng thái", dataIndex: "status", key: "status" },
  { title: "Đăng nhập gần nhất", dataIndex: "lastLogin", key: "lastLogin" },
  { title: "Thao tác", key: "actions", align: "right" },
];

function Accounts() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="accounts">
        <PageHeader
          title="Tài khoản quản trị"
          actions={
            <Button type="primary" icon={<PlusOutlined />}>
              Thêm tài khoản
            </Button>
          }
        />

        <div className="accounts__panel">
          <Tabs className="accounts__tabs" items={tabs} />

          <div className="accounts__filters">
            <Input
              className="accounts__search"
              prefix={<SearchOutlined />}
              placeholder="Tìm tên, email"
            />
            <Select
              className="accounts__select"
              defaultValue="all"
              options={[{ value: "all", label: "Mọi vai trò" }]}
            />
            <Select
              className="accounts__select"
              defaultValue="all"
              options={[{ value: "all", label: "Mọi trạng thái" }]}
            />
          </div>

          <Table
            columns={columns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có tài khoản" }}
            pagination={false}
            scroll={{ x: 900 }}
          />

          <div className="accounts__total">Hiển thị 0 tài khoản</div>
        </div>
      </div>
    </ConfigProvider>
  );
}

export default Accounts;
