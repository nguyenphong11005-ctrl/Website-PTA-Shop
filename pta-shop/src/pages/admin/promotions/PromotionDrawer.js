import { Button, Checkbox, DatePicker, Drawer, Form, Input, Select } from "antd";
import "./PromotionDrawer.scss";

function PromotionDrawer({ open, onClose }) {
  return (
    <Drawer
      open={open}
      title="Tạo mã giảm giá"
      size={520}
      closable={{ placement: "end" }}
      onClose={onClose}
      destroyOnHidden
      styles={{ header: { padding: "16px 20px" }, body: { padding: 20 }, footer: { padding: 20 } }}
      footer={
        <div className="admin-promotion-drawer__footer">
          <Button block onClick={onClose}>
            Hủy
          </Button>
          <Button type="primary" block>
            Tạo mã
          </Button>
        </div>
      }
    >
      <Form layout="vertical" component="div">
        <Form.Item label="Mã" required extra="Chữ hoa và số, không dấu.">
          <Input placeholder="—" />
        </Form.Item>
        <div className="admin-form-grid">
          <Form.Item label="Loại giảm">
            <Select placeholder="Theo phần trăm" />
          </Form.Item>
          <Form.Item label="Mức giảm (%)" required>
            <Input placeholder="—" />
          </Form.Item>
          <Form.Item label="Giảm tối đa">
            <Input placeholder="—" />
          </Form.Item>
          <Form.Item label="Đơn tối thiểu">
            <Input placeholder="—" />
          </Form.Item>
          <Form.Item label="Bắt đầu" required>
            <DatePicker className="admin-promotion-drawer__date" format="DD/MM/YYYY" placeholder="dd/mm/yyyy" />
          </Form.Item>
          <Form.Item label="Kết thúc" required>
            <DatePicker className="admin-promotion-drawer__date" format="DD/MM/YYYY" placeholder="dd/mm/yyyy" />
          </Form.Item>
          <Form.Item label="Tổng lượt dùng">
            <Input placeholder="—" />
          </Form.Item>
          <Form.Item label="Lượt dùng mỗi khách">
            <Input placeholder="—" />
          </Form.Item>
        </div>
        <Form.Item label="Áp dụng cho">
          <Select placeholder="Tất cả sản phẩm" />
        </Form.Item>
        <Checkbox>Hiện mã trên trang Khuyến mãi</Checkbox>
      </Form>
    </Drawer>
  );
}

export default PromotionDrawer;
