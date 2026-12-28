import { Form, Input, Modal, Select } from "antd";

function BankAccountModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Thêm tài khoản ngân hàng"
      okText="Lưu tài khoản"
      cancelText="Hủy"
      width={560}
      centered
      destroyOnHidden
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <Form.Item label="Ngân hàng" required>
          <Select placeholder="Chọn ngân hàng" />
        </Form.Item>
        <Form.Item label="Số tài khoản" required>
          <Input placeholder="Nhập số tài khoản" />
        </Form.Item>
        <Form.Item label="Tên chủ tài khoản" required>
          <Input placeholder="Viết đúng như trên tài khoản" />
        </Form.Item>
        <Form.Item label="Dùng cho">
          <Select placeholder="Nhận thanh toán QR" />
        </Form.Item>
        <Form.Item label="Mã xác thực 2 lớp" required extra="Bắt buộc khi thay đổi thông tin nhận tiền.">
          <Input placeholder="Mã 6 số" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default BankAccountModal;
