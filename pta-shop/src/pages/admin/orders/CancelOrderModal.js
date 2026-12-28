import { Form, Input, Modal, Select } from "antd";

function CancelOrderModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Hủy đơn —?"
      okText="Hủy đơn hàng"
      okButtonProps={{ danger: true }}
      cancelText="Giữ đơn"
      width={560}
      centered
      destroyOnHidden
      onOk={onClose}
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <Form.Item>— · — · —. Sản phẩm sẽ được trả lại tồn kho và khách nhận thông báo hủy.</Form.Item>
        <Form.Item label="Lý do hủy" required>
          <Select placeholder="—" />
        </Form.Item>
        <Form.Item label="Ghi chú cho khách">
          <Input.TextArea placeholder="Không bắt buộc" style={{ height: 96 }} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default CancelOrderModal;
