import { Button, Checkbox, ConfigProvider, Form, Input, message } from "antd";
import { Link } from "react-router";
import { adminTheme } from "../../../../shared/styles/theme";
import "./index.scss";

function LoginAdmin() {
  const [messageApi, contextHolder] = message.useMessage();

  const handleFinish = () => {
    // Chưa có API đăng nhập. Không log hay lưu mật khẩu ở trình duyệt.
    messageApi.info("Chức năng đăng nhập chưa được kết nối.");
  };

  return (
    <ConfigProvider theme={adminTheme}>
      {contextHolder}
      <div className="login-admin">
        <aside className="login-admin__aside">
          <div className="login-admin__brand">
            <span className="login-admin__logo">PTA Shop</span>
            <span className="login-admin__badge">Superadmin</span>
          </div>

          <div className="login-admin__intro">
            <h1 className="login-admin__title">Quản trị hệ thống PTA Shop</h1>
            <p className="login-admin__desc">
              Khu vực quản trị cấp cao nhất. Mọi thao tác đều được ghi vào nhật
              ký.
            </p>
          </div>

          <p className="login-admin__copyright">© 2026, PTA Shop</p>
        </aside>

        <main className="login-admin__main">
          <div className="login-admin__panel">
            <h2 className="login-admin__heading">Đăng nhập Superadmin</h2>
            <p className="login-admin__subheading">
              Chỉ dành cho tài khoản Superadmin.
            </p>

            <Form
              name="login-admin"
              labelCol={{ sm: { span: 7 } }}
              wrapperCol={{ sm: { span: 17 } }}
              initialValues={{ remember: true }}
              onFinish={handleFinish}
              autoComplete="on"
            >
              <Form.Item
                label="Email"
                name="email"
                rules={[
                  { required: true, message: "Vui lòng nhập email" },
                  { type: "email", message: "Email không đúng định dạng" },
                ]}
              >
                <Input autoComplete="username" />
              </Form.Item>

              <Form.Item
                label="Mật khẩu"
                name="password"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
              >
                <Input.Password autoComplete="current-password" />
              </Form.Item>

              <Form.Item label={null}>
                <div className="login-admin__options">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Ghi nhớ thiết bị này</Checkbox>
                  </Form.Item>
                  <Link
                    to="/admin/quen-mat-khau"
                    className="login-admin__forgot"
                  >
                    Quên mật khẩu?
                  </Link>
                </div>
              </Form.Item>

              <Form.Item label={null}>
                <Button type="primary" htmlType="submit">
                  Đăng nhập
                </Button>
              </Form.Item>
            </Form>

            <p className="login-admin__note">
              Bạn là quản lý hoặc nhân viên?{" "}
              <Link to="/dang-nhap" className="login-admin__link">
                Đăng nhập tại trang chung
              </Link>
            </p>
          </div>
        </main>
      </div>
    </ConfigProvider>
  );
}

export default LoginAdmin;
