import { Form, Input, Modal, Select } from "antd";

function RoleFormModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Tạo vai trò"
      okText="Tạo và phân quyền"
      cancelText="Hủy"
      width={560}
      centered
      destroyOnHidden
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <Form.Item label="Tên vai trò" required>
          <Input placeholder="Ví dụ: Trưởng ca bán hàng" />
        </Form.Item>
        <Form.Item label="Mô tả">
          <Input.TextArea placeholder="Vai trò này phụ trách việc gì?" style={{ height: 96 }} />
        </Form.Item>
        <Form.Item label="Sao chép quyền từ">
          <Select placeholder="Nhân viên bán hàng" />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default RoleFormModal;
