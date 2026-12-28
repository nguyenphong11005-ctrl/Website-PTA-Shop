import { CheckOutlined, PrinterOutlined, TruckOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Form, Input, Table, Timeline } from "antd";
import { useState } from "react";
import { Link } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../../shared/hooks/usePermission";
import ShipmentDrawer from "../../shipments/ShipmentDrawer";
import "./index.scss";

const itemColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product" },
  { title: "Đơn giá", dataIndex: "price", key: "price", align: "right" },
  { title: "SL", dataIndex: "quantity", key: "quantity", align: "right" },
  { title: "Thành tiền", dataIndex: "amount", key: "amount", align: "right" },
];

const steps = ["Hoàn thành", "Đang giao hàng", "Đã bàn giao vận chuyển", "Đã xác nhận", "Khách đặt hàng"];

const historyItems = steps.map((step) => ({
  key: step,
  color: "gray",
  content: (
    <>
      <div className="admin-strong">{step}</div>
      <div className="admin-muted admin-xs">—</div>
    </>
  ),
}));

function OrderDetail() {
  const { can } = usePermission();
  const [isTracking, setIsTracking] = useState(false);

  return (
    <div className="admin-order-detail">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/orders">Đơn hàng</Link> / Chi tiết
          </>
        }
        title="Đơn —"
        description="Đặt lúc —"
        actions={
          <>
            {can("order.export") && <Button icon={<PrinterOutlined />}>In hóa đơn</Button>}
            {can("order.update") && (
              <Button type="primary" icon={<CheckOutlined />}>
                Đánh dấu hoàn thành
              </Button>
            )}
          </>
        }
      />

      <div className="admin-grid-2-1 admin-order-detail__grid">
        <div className="admin-stack">
          <Card
            styles={{ body: { padding: 0 } }}
            title={<h2>Sản phẩm</h2>}
            extra={<span className="admin-muted">—</span>}
          >
            <Table columns={itemColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 560 }} />
            <div className="admin-kv admin-order-detail__summary">
              <div>
                <span>Tạm tính</span>
                <span>—</span>
              </div>
              <div>
                <span>Giảm giá</span>
                <span>—</span>
              </div>
              <div>
                <span>Phí vận chuyển</span>
                <span>—</span>
              </div>
              <div className="admin-total">
                <span>Tổng cộng</span>
                <span>—</span>
              </div>
            </div>
          </Card>

          <Card title={<h2>Vận đơn</h2>}>
            <div className="admin-order-detail__shipment">
              {["Đơn vị vận chuyển", "Mã vận đơn", "Trạng thái"].map((label) => (
                <div key={label}>
                  <div className="admin-muted admin-xs">{label}</div>
                  <div className="admin-strong">—</div>
                </div>
              ))}
              <Button size="small" icon={<TruckOutlined />} onClick={() => setIsTracking(true)}>
                Theo dõi
              </Button>
            </div>
          </Card>

          <Card title={<h2>Lịch sử đơn</h2>}>
            <Timeline className="admin-order-detail__history" items={historyItems} />
          </Card>
        </div>

        <div className="admin-stack">
          <Card
            title={<h2>Khách hàng</h2>}
            extra={
              <Link className="admin-link" to="/admin/customers">
                Hồ sơ
              </Link>
            }
          >
            <div className="admin-order-detail__customer">
              <Avatar className="admin-order-detail__avatar" size={36}>
                —
              </Avatar>
              <div>
                <div className="admin-strong">—</div>
                <div className="admin-muted admin-xs">—</div>
              </div>
            </div>
            <div className="admin-kv">
              <div>
                <span className="admin-muted">Điện thoại</span>
                <span>—</span>
              </div>
              <div>
                <span className="admin-muted">Đơn đã đặt</span>
                <span>—</span>
              </div>
            </div>
          </Card>

          <Card title={<h2>Giao đến</h2>}>
            —<br />—<br />—
          </Card>

          <Card title={<h2>Thanh toán</h2>}>
            <div className="admin-kv">
              {["Hình thức", "Số tiền", "Trạng thái"].map((label) => (
                <div key={label}>
                  <span className="admin-muted">{label}</span>
                  <span>—</span>
                </div>
              ))}
            </div>
          </Card>

          <Card title={<h2>Ghi chú nội bộ</h2>}>
            <Form layout="vertical" component="div">
              <Form.Item label="Chỉ nhân viên nhìn thấy">
                <Input.TextArea placeholder="Nhập ghi chú" style={{ height: 96 }} />
              </Form.Item>
            </Form>
            {can("order.update") && <Button size="small">Lưu ghi chú</Button>}
          </Card>
        </div>
      </div>

      <ShipmentDrawer open={isTracking} onClose={() => setIsTracking(false)} />
    </div>
  );
}

export default OrderDetail;
