import { SafetyOutlined } from "@ant-design/icons";
import { Alert, Button, Checkbox, ConfigProvider, Form, Input, message } from "antd";
import { useState } from "react";
import { Link } from "react-router";
import formConfig from "../../../shared/const/formConfig";
import { adminAlert, adminTheme } from "../../../shared/styles/theme";
import "../../../shared/styles/admin/admin.scss";
import "./index.scss";

function LoginAdmin() {
  const [messageApi, contextHolder] = message.useMessage();
  // Bước 1: email và mật khẩu. Bước 2: mã xác thực 2 lớp
  const [step, setStep] = useState(1);
  const isCodeStep = step === 2;

  const handleFinish = () => {
    // Chưa có API đăng nhập. Không log hay lưu mật khẩu ở trình duyệt.
    messageApi.info("Chức năng đăng nhập chưa được kết nối.");
  };

  return (
    <ConfigProvider theme={adminTheme} alert={adminAlert} form={formConfig}>
      {contextHolder}
      <div className="admin-login">
        <aside className="admin-login__aside">
          <div className="admin-login__brand">
            <span className="admin-login__logo">PTA Shop</span>
            <span className="admin-login__badge">Quản trị</span>
          </div>

          <div>
            <div className="admin-login__title">{isCodeStep ? "Xác minh đúng là bạn" : "Quản trị PTA Shop"}</div>
            <p className="admin-login__desc">
              Một trang quản trị cho mọi vai trò. Bạn chỉ thấy phần được cấp quyền. Mọi thao tác đều được ghi vào nhật
              ký.
            </p>
          </div>

          <p className="admin-login__copyright">© 2026, PTA Shop</p>
        </aside>

        <main className="admin-login__main">
          <div className="admin-login__panel">
            <h1 className="admin-login__heading">{isCodeStep ? "Nhập mã xác thực" : "Đăng nhập quản trị"}</h1>
            <p className="admin-login__subheading">
              {isCodeStep
                ? "Mở ứng dụng xác thực và nhập mã 6 số."
                : "Dành cho chủ cửa hàng, quản lý và nhân viên."}
            </p>

            {isCodeStep ? (
              <Form name="admin-two-factor" onFinish={handleFinish}>
                <Form.Item name="code" rules={[{ required: true, message: "Vui lòng nhập mã xác thực" }]}>
                  <Input.OTP
                    length={6}
                    classNames={{ root: "admin-login__otp", input: "admin-login__otp-input" }}
                  />
                </Form.Item>
                <Button type="primary" htmlType="submit" block>
                  Đăng nhập
                </Button>
                <div className="admin-login__recovery">
                  <button type="button" className="admin-link">
                    Dùng mã khôi phục
                  </button>
                </div>
                <Alert
                  type="warning"
                  showIcon
                  icon={<SafetyOutlined />}
                  title="Khóa tài khoản 15 phút sau 5 lần nhập sai."
                />
              </Form>
            ) : (
              <Form
                name="admin-login"
                layout="vertical"
                initialValues={{ remember: false }}
                onFinish={() => setStep(2)}
                autoComplete="on"
              >
                <Form.Item
                  label="Email"
                  className="admin-login__field"
                  name="email"
                  required
                  rules={[
                    { required: true, message: "Vui lòng nhập email" },
                    { type: "email", message: "Email không đúng định dạng" },
                  ]}
                >
                  <Input placeholder="ten@example.com" autoComplete="username" />
                </Form.Item>

                <Form.Item
                  label="Mật khẩu"
                  className="admin-login__field"
                  name="password"
                  rules={[{ required: true, message: "Vui lòng nhập mật khẩu" }]}
                >
                  <Input.Password visibilityToggle={false} placeholder="Nhập mật khẩu" autoComplete="current-password" />
                </Form.Item>

                <div className="admin-login__options">
                  <Form.Item name="remember" valuePropName="checked" noStyle>
                    <Checkbox>Ghi nhớ thiết bị này</Checkbox>
                  </Form.Item>
                  <Link to="/admin/quen-mat-khau" className="admin-link">
                    Quên mật khẩu?
                  </Link>
                </div>

                <Button type="primary" htmlType="submit" block>
                  Tiếp tục
                </Button>
              </Form>
            )}
          </div>
        </main>
      </div>
    </ConfigProvider>
  );
}

export default LoginAdmin;
