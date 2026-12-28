import { Card, Form, Input } from "antd";
import usePermission from "../../../shared/hooks/usePermission";

const linkGroups = ["Liên kết nhanh", "Liên kết hữu ích", "Thông tin"];

function FooterTab() {
  const { can } = usePermission();

  return (
    <div className="admin-stack">
      <div className="admin-grid-3">
        {linkGroups.map((title) => (
          <Card key={title} title={<h2>{title}</h2>}>
            <div className="admin-website__empty admin-muted">—</div>
            {can("banner.update") && (
              <button type="button" className="admin-link">
                Thêm liên kết
              </button>
            )}
          </Card>
        ))}
      </div>

      <Card title={<h2>Thông tin chân trang</h2>}>
        <Form layout="vertical" component="div">
          <Form.Item label="Lời giới thiệu">
            <Input.TextArea placeholder="—" style={{ height: 96 }} />
          </Form.Item>
          <div className="admin-form-grid">
            <Form.Item label="Dòng bản quyền" className="admin-website__last">
              <Input placeholder="—" />
            </Form.Item>
            <Form.Item
              label="Hotline"
              className="admin-website__last"
              extra={<span className="admin-xs">Đổi trong Thông tin & hotline.</span>}
            >
              <Input className="admin-readonly" placeholder="—" readOnly />
            </Form.Item>
          </div>
        </Form>
      </Card>

      <Card title={<h2>Xem trước</h2>} styles={{ body: { padding: 0 } }}>
        <div className="admin-website__preview">
          <div>
            <span className="admin-website__logo">PTA Shop</span>
            <div>—</div>
          </div>
          {[...linkGroups, "Liên hệ"].map((title) => (
            <div key={title}>
              <div className="admin-website__preview-title">{title}</div>
              <div>—</div>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}

export default FooterTab;
