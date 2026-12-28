import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Form,
  Input,
  InputNumber,
  Row,
  Switch,
  Table,
} from "antd";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

const sessionColumns = [
  { title: "Tài khoản", dataIndex: "account", key: "account", align: "center" },
  { title: "Thiết bị", dataIndex: "device", key: "device", align: "center" },
  { title: "Lần cuối", dataIndex: "lastActive", key: "lastActive", align: "center" },
  { title: "Thao tác", key: "actions", align: "center" },
];

function Security() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="security">
        <PageHeader
          title="Bảo mật"
          description="Quy định đăng nhập cho tài khoản quản trị."
          actions={
            <Button type="primary">Lưu thay đổi</Button>
          }
        />

        <Row gutter={[20, 20]}>
          <Col xs={24} lg={16} className="security__column">
            <Card
              className="security__card"
              title={<h2 className="security__card-title">Đăng nhập</h2>}
            >
              <Form name="security-login" layout="vertical">
                <div className="security__option">
                  <div>
                    <span className="security__option-name">
                      Bắt buộc xác thực 2 lớp cho Superadmin
                    </span>
                    <span className="security__option-note">Không nên tắt</span>
                  </div>
                  <Form.Item
                    name="twoFactorSuperAdmin"
                    valuePropName="checked"
                    noStyle
                  >
                    <Switch aria-label="Xác thực 2 lớp cho Superadmin" />
                  </Form.Item>
                </div>
                <div className="security__option">
                  <span className="security__option-name">
                    Bắt buộc xác thực 2 lớp cho Quản lý cửa hàng
                  </span>
                  <Form.Item
                    name="twoFactorManager"
                    valuePropName="checked"
                    noStyle
                  >
                    <Switch aria-label="Xác thực 2 lớp cho Quản lý cửa hàng" />
                  </Form.Item>
                </div>

                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item label="Khóa sau số lần nhập sai" name="maxAttempts">
                      <InputNumber className="security__number" min={1}/>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="Thời gian khóa (phút)" name="lockMinutes">
                      <InputNumber className="security__number" min={1}/>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Tự đăng xuất khi không hoạt động (phút)"
                      name="idleMinutes"
                    >
                      <InputNumber className="security__number" min={1}/>
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Độ dài mật khẩu tối thiểu"
                      name="minPasswordLength"
                    >
                      <InputNumber className="security__number" min={1}/>
                    </Form.Item>
                  </Col>
                </Row>
              </Form>
            </Card>

            <Card
              className="security__card"
              styles={{ body: { padding: 0 } }}
              title={
                <h2 className="security__card-title">Phiên đang đăng nhập</h2>
              }
            >
              <Table
                columns={sessionColumns}
                dataSource={[]}
                rowKey="id"
                locale={{ emptyText: "Chưa có phiên đăng nhập" }}
                pagination={false}
                scroll={{ x: 600 }}
              />
            </Card>
          </Col>

          <Col xs={24} lg={8}>
            <Card
              className="security__card"
              title={<h2 className="security__card-title">Hồ sơ Superadmin</h2>}
            >
              <Form name="security-profile" layout="vertical">
                <Form.Item label="Họ và tên" name="fullName">
                  <Input placeholder="[Họ và tên]" />
                </Form.Item>
                <Form.Item label="Email" name="email">
                  <Input placeholder="[Email]" disabled />
                </Form.Item>
                <Form.Item label="Mật khẩu hiện tại" name="currentPassword">
                  <Input.Password
                    placeholder="Nhập mật khẩu hiện tại"
                    autoComplete="current-password"
                  />
                </Form.Item>
                <Form.Item label="Mật khẩu mới" name="newPassword">
                  <Input.Password
                    placeholder="Ít nhất 8 ký tự"
                    autoComplete="new-password"
                  />
                </Form.Item>
                <Button type="primary" block>
                  Đổi mật khẩu
                </Button>
              </Form>
            </Card>
          </Col>
        </Row>
      </div>
    </ConfigProvider>
  );
}

export default Security;
