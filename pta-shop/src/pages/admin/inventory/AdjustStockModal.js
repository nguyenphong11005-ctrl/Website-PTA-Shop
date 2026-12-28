import { Form, Input, Modal, Select } from "antd";
import ProductCell from "../../../shared/components/ProductCell/ProductCell";

function AdjustStockModal({ open, onClose }) {
  return (
    <Modal
      open={open}
      title="Điều chỉnh tồn kho"
      okText="Gửi điều chỉnh"
      cancelText="Hủy"
      width={560}
      centered
      destroyOnHidden
      onOk={onClose}
      onCancel={onClose}
    >
      <Form layout="vertical" component="div">
        <Form.Item>
          <ProductCell name="—" note="— / —" />
        </Form.Item>
        <div className="admin-form-grid">
          <Form.Item label="Tồn trên hệ thống">
            <Input placeholder="—" readOnly variant="filled" />
          </Form.Item>
          <Form.Item label="Số đếm thực tế" required extra={<span className="admin-xs">Chênh lệch: —</span>}>
            <Input placeholder="—" />
          </Form.Item>
        </div>
        <Form.Item label="Lý do" required>
          <Select placeholder="—" />
        </Form.Item>
        <Form.Item label="Ghi chú">
          <Input.TextArea placeholder="Không bắt buộc" style={{ height: 96 }} />
        </Form.Item>
      </Form>
    </Modal>
  );
}

export default AdjustStockModal;
