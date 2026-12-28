import { Button, Card, Form, Input, InputNumber, Switch, Table } from "antd";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import PersonCell from "../../../shared/components/PersonCell/PersonCell";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const numberFields = [
  { name: "maxAttempts", label: "Khóa sau số lần nhập sai" },
  { name: "lockMinutes", label: "Thời gian khóa (phút)" },
  { name: "idleMinutes", label: "Tự đăng xuất khi không hoạt động (phút)" },
  { name: "minPasswordLength", label: "Độ dài mật khẩu tối thiểu" },
];

function Security() {
  const { can } = usePermission();
  const canUpdate = can("security.update");

  const sessionColumns = [
    {
      title: "Tài khoản",
      key: "account",
      render: (_, session) => <PersonCell name={session.name} note={session.role} />,
    },
    { title: "Thiết bị", dataIndex: "device", key: "device" },
    { title: "Lần cuối", dataIndex: "lastActive", key: "lastActive" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, session) =>
        session.isCurrent ? "Thiết bị này" : canUpdate && <Button size="small">Đăng xuất</Button>,
    },
  ];

  return (
    <div className="admin-security">
      <PageHeader
        title="Bảo mật"
        description="Quy định đăng nhập cho tài khoản quản trị."
        actions={canUpdate && <Button type="primary">Lưu thay đổi</Button>}
      />

      <div className="admin-grid-2-1">
        <div className="admin-stack">
          <Card title={<h2>Đăng nhập</h2>}>
            <Form name="security-login" layout="vertical" disabled={!canUpdate}>
              <div className="admin-security__option">
                <div>
                  <div className="admin-strong">Bắt buộc xác thực 2 lớp cho Superadmin</div>
                  <div className="admin-muted admin-xs">Không nên tắt</div>
                </div>
                <Form.Item name="twoFactorSuperAdmin" valuePropName="checked" noStyle>
                  <Switch aria-label="Xác thực 2 lớp cho Superadmin" />
                </Form.Item>
              </div>
              <div className="admin-security__option">
                <div className="admin-strong">Bắt buộc xác thực 2 lớp cho Quản lý cửa hàng</div>
                <Form.Item name="twoFactorManager" valuePropName="checked" noStyle>
                  <Switch aria-label="Xác thực 2 lớp cho Quản lý cửa hàng" />
                </Form.Item>
              </div>

              <div className="admin-form-grid admin-security__numbers">
                {numberFields.map((field) => (
                  <Form.Item key={field.name} label={field.label} name={field.name}>
                    <InputNumber className="admin-security__number" min={1} placeholder="—" />
                  </Form.Item>
                ))}
              </div>
            </Form>
          </Card>

          <Card styles={{ body: { padding: 0 } }} title={<h2>Phiên đang đăng nhập</h2>}>
            <Table columns={sessionColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 560 }} />
          </Card>
        </div>

        <div className="admin-stack">
          <Card title={<h2>Hồ sơ Superadmin</h2>}>
            <Form name="security-profile" layout="vertical">
              <Form.Item label="Họ và tên" name="fullName">
                <Input placeholder="[Họ và tên]" />
              </Form.Item>
              <Form.Item label="Email" name="email">
                <Input className="admin-readonly" placeholder="[Email]" readOnly />
              </Form.Item>
              <Form.Item label="Mật khẩu hiện tại" name="currentPassword">
                <Input.Password visibilityToggle={false} placeholder="Nhập mật khẩu hiện tại" autoComplete="current-password" />
              </Form.Item>
              <Form.Item label="Mật khẩu mới" name="newPassword">
                <Input.Password visibilityToggle={false} placeholder="Ít nhất 8 ký tự" autoComplete="new-password" />
              </Form.Item>
              <Button type="primary" block>
                Đổi mật khẩu
              </Button>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default Security;
