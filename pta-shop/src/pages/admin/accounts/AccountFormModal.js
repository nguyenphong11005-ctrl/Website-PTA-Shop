import { InfoCircleOutlined } from "@ant-design/icons";
import { Alert, Form, Input, Modal, Select } from "antd";

function AccountFormModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Thêm tài khoản quản trị"
      okText="Tạo và gửi lời mời"
      cancelText="Hủy"
      width={820}
      centered
      destroyOnHidden
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <div className="admin-form-grid">
          <Form.Item label="Họ và tên" required>
            <Input placeholder="Nhập họ và tên" />
          </Form.Item>
          <Form.Item label="Số điện thoại">
            <Input placeholder="Nhập số điện thoại" />
          </Form.Item>
          <Form.Item label="Email đăng nhập" required extra="Hệ thống gửi liên kết để người dùng tự đặt mật khẩu.">
            <Input placeholder="ten@example.com" />
          </Form.Item>
          <Form.Item label="Vai trò" required>
            <Select placeholder="Quản lý cửa hàng" />
          </Form.Item>
        </div>
      </Form>
      <Alert type="info" showIcon icon={<InfoCircleOutlined />} title="Quản lý cửa hàng được tạo nhân viên và cấp cho nhân viên các quyền mình đang có." />
    </Modal>
  );
}

export default AccountFormModal;
