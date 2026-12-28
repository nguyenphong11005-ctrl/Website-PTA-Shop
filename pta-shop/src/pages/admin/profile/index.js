import { LogoutOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input } from "antd";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

function Profile() {
  return (
    <div className="admin-profile">
      <PageHeader
        title="Hồ sơ cá nhân"
        description="Thông tin đăng nhập của bạn."
        actions={<Button type="primary">Lưu thay đổi</Button>}
      />

      <Form layout="vertical" component="div">
        <div className="admin-grid-2-1">
          <div className="admin-stack">
            <Card title={<h2>Thông tin</h2>}>
              <div className="admin-form-grid admin-profile__fields">
                <Form.Item label="Họ và tên" required>
                  <Input placeholder="—" />
                </Form.Item>
                <Form.Item label="Số điện thoại">
                  <Input placeholder="—" />
                </Form.Item>
                <Form.Item label="Email">
                  <Input className="admin-readonly" placeholder="—" readOnly />
                </Form.Item>
                <Form.Item label="Vai trò">
                  <Input className="admin-readonly" placeholder="—" readOnly />
                </Form.Item>
              </div>
            </Card>

            <Card title={<h2>Đổi mật khẩu</h2>}>
              <Form.Item label="Mật khẩu hiện tại">
                <Input.Password visibilityToggle={false} placeholder="Nhập mật khẩu hiện tại" autoComplete="current-password" />
              </Form.Item>
              <div className="admin-form-grid admin-profile__fields">
                <Form.Item label="Mật khẩu mới">
                  <Input.Password visibilityToggle={false} placeholder="Ít nhất 8 ký tự" autoComplete="new-password" />
                </Form.Item>
                <Form.Item label="Nhập lại mật khẩu mới">
                  <Input.Password visibilityToggle={false} placeholder="Nhập lại mật khẩu" autoComplete="new-password" />
                </Form.Item>
              </div>
            </Card>
          </div>

          <div className="admin-stack">
            <Card title={<h2>Bảo mật</h2>}>
              <div className="admin-profile__two-factor">
                <div>
                  <div className="admin-strong">Xác thực 2 lớp</div>
                  <div className="admin-muted admin-xs">—</div>
                </div>
                <Button size="small">Thiết lập lại</Button>
              </div>
              <Button block icon={<LogoutOutlined />}>
                Đăng xuất
              </Button>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default Profile;
