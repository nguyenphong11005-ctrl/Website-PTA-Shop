import { UploadOutlined } from "@ant-design/icons";
import {
  Button,
  Card,
  Checkbox,
  Col,
  ConfigProvider,
  Form,
  Input,
  Row,
  Switch,
} from "antd";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

function InfoWeb() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="info-web">
        <PageHeader
          title="Thông tin & hotline"
          description="Dùng chung cho website, hóa đơn và email."
          actions={
            <Button type="primary">Lưu thay đổi</Button>
          }
        />

        <Form layout="vertical">
          <Row gutter={[20, 20]}>
            <Col xs={24} lg={16} className="info-web__column">
              <Card
                title={
                  <h2 className="info-web__card-title">Thông tin cửa hàng</h2>
                }
              >
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item label="Tên cửa hàng" name="storeName" required>
                      <Input placeholder="[Tên cửa hàng]" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="Email liên hệ" name="email" required>
                      <Input placeholder="[Email cửa hàng]" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item label="Địa chỉ" name="address">
                  <Input placeholder="[Địa chỉ cửa hàng]" />
                </Form.Item>
                <Form.Item label="Giờ làm việc" name="openingHours">
                  <Input placeholder="[Giờ làm việc]" />
                </Form.Item>
              </Card>

              <Card title={<h2 className="info-web__card-title">Hotline</h2>}>
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item
                      label="Hotline chính"
                      name="mainHotline"
                      extra="Hiện ở đầu trang, chân trang và hóa đơn."
                      required
                    >
                      <Input placeholder="[Số hotline]" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="Hotline khiếu nại" name="supportHotline">
                      <Input placeholder="Không bắt buộc" />
                    </Form.Item>
                  </Col>
                </Row>
                <Form.Item
                  name="showCallButton"
                  valuePropName="checked"
                  noStyle
                >
                  <Checkbox>Hiện nút gọi nhanh trên website</Checkbox>
                </Form.Item>
              </Card>

              <Card
                title={<h2 className="info-web__card-title">Mạng xã hội</h2>}
              >
                <Row gutter={16}>
                  <Col xs={24} md={12}>
                    <Form.Item label="Facebook" name="facebook">
                      <Input placeholder="Dán liên kết trang" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="Instagram" name="instagram">
                      <Input placeholder="Dán liên kết trang" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="TikTok" name="tiktok">
                      <Input placeholder="Dán liên kết trang" />
                    </Form.Item>
                  </Col>
                  <Col xs={24} md={12}>
                    <Form.Item label="X" name="x">
                      <Input placeholder="Dán liên kết trang" />
                    </Form.Item>
                  </Col>
                </Row>
              </Card>
            </Col>

            <Col xs={24} lg={8} className="info-web__column">
              <Card title={<h2 className="info-web__card-title">Logo</h2>}>
                <div className="info-web__logo">
                  <span className="info-web__logo-text">PTA Shop</span>
                </div>
                <Button icon={<UploadOutlined />} block>
                  Thay logo
                </Button>
                <p className="info-web__note">
                  PNG hoặc SVG nền trong, tối đa 1MB.
                </p>
              </Card>

              <Card
                title={
                  <h2 className="info-web__card-title">Trạng thái website</h2>
                }
              >
                <div className="info-web__status">
                  <div>
                    <span className="info-web__status-title">Đang mở bán</span>
                    <span className="info-web__note">
                      Tắt để hiện trang bảo trì
                    </span>
                  </div>
                  <Form.Item name="isOpen" valuePropName="checked" noStyle>
                    <Switch />
                  </Form.Item>
                </div>
              </Card>
            </Col>
          </Row>
        </Form>
      </div>
    </ConfigProvider>
  );
}

export default InfoWeb;
