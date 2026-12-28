import { UploadOutlined } from "@ant-design/icons";
import { Button, Card, Checkbox, Form, Input, Switch } from "antd";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const socials = [
  { name: "facebook", label: "Facebook" },
  { name: "instagram", label: "Instagram" },
  { name: "tiktok", label: "TikTok" },
  { name: "x", label: "X" },
];

function InfoWeb() {
  const { can } = usePermission();

  return (
    <div className="admin-info">
      <PageHeader
        title="Thông tin & hotline"
        description="Dùng chung cho website, hóa đơn và email."
        actions={can("store_config.update") && <Button type="primary">Lưu thay đổi</Button>}
      />

      <Form layout="vertical">
        <div className="admin-grid-2-1">
          <div className="admin-stack">
            <Card title={<h2>Thông tin cửa hàng</h2>}>
              <div className="admin-form-grid">
                <Form.Item label="Tên cửa hàng" name="storeName" required>
                  <Input placeholder="[Tên cửa hàng]" />
                </Form.Item>
                <Form.Item label="Email liên hệ" name="email" required>
                  <Input placeholder="[Email cửa hàng]" />
                </Form.Item>
              </div>
              <Form.Item label="Địa chỉ" name="address">
                <Input placeholder="[Địa chỉ cửa hàng]" />
              </Form.Item>
              <Form.Item label="Giờ làm việc" name="openingHours" className="admin-info__last">
                <Input placeholder="[Giờ làm việc]" />
              </Form.Item>
            </Card>

            <Card title={<h2>Hotline</h2>}>
              <div className="admin-form-grid">
                <Form.Item
                  label="Hotline chính"
                  name="mainHotline"
                  extra={<span className="admin-xs">Hiện ở đầu trang, chân trang và hóa đơn.</span>}
                  required
                >
                  <Input placeholder="[Số hotline]" />
                </Form.Item>
                <Form.Item label="Hotline khiếu nại" name="supportHotline">
                  <Input placeholder="Không bắt buộc" />
                </Form.Item>
              </div>
              <Form.Item name="showCallButton" valuePropName="checked" noStyle>
                <Checkbox>Hiện nút gọi nhanh trên website</Checkbox>
              </Form.Item>
            </Card>

            <Card title={<h2>Mạng xã hội</h2>}>
              <div className="admin-form-grid">
                {socials.map((social) => (
                  <Form.Item key={social.name} label={social.label} name={social.name}>
                    <Input placeholder="Dán liên kết trang" />
                  </Form.Item>
                ))}
              </div>
            </Card>
          </div>

          <div className="admin-stack">
            <Card title={<h2>Logo</h2>}>
              <div className="admin-info__logo">
                <span className="admin-info__logo-text">PTA Shop</span>
              </div>
              <Button icon={<UploadOutlined />} block>
                Thay logo
              </Button>
              <div className="admin-info__note admin-muted admin-xs">PNG hoặc SVG nền trong, tối đa 1MB.</div>
            </Card>

            <Card title={<h2>Trạng thái website</h2>}>
              <div className="admin-info__status">
                <div>
                  <div className="admin-strong">Đang mở bán</div>
                  <div className="admin-muted admin-xs">Tắt để hiện trang bảo trì</div>
                </div>
                <Form.Item name="isOpen" valuePropName="checked" noStyle>
                  <Switch aria-label="Đang mở bán" />
                </Form.Item>
              </div>
            </Card>
          </div>
        </div>
      </Form>
    </div>
  );
}

export default InfoWeb;
