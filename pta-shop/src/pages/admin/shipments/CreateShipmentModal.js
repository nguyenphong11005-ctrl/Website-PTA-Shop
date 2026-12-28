import { Checkbox, Form, Input, Modal, Select } from "antd";

function CreateShipmentModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Tạo vận đơn"
      okText="Tạo vận đơn"
      cancelText="Hủy"
      width={820}
      centered
      destroyOnHidden
      onOk={onClose}
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <div className="admin-form-grid">
          <Form.Item label="Đơn hàng" required>
            <Select placeholder="—" />
          </Form.Item>
          <Form.Item label="Đơn vị vận chuyển" required>
            <Select placeholder="—" />
          </Form.Item>
          <Form.Item label="Khối lượng (gram)" required>
            <Input placeholder="—" />
          </Form.Item>
          <Form.Item
            label="Tiền thu hộ COD"
            extra={<span className="admin-xs">Tự tính theo hình thức thanh toán.</span>}
          >
            <Input placeholder="—" readOnly variant="filled" />
          </Form.Item>
        </div>
        <Form.Item label="Địa chỉ lấy hàng">
          <Input placeholder="[Địa chỉ kho]" />
        </Form.Item>
        <Form.Item label="Ghi chú cho người giao">
          <Input placeholder="Ví dụ: gọi trước khi giao" />
        </Form.Item>
        <Checkbox>Cho khách xem hàng trước khi nhận</Checkbox>
      </Form>
    </Modal>
  );
}

export default CreateShipmentModal;
