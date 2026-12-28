import { CheckOutlined } from "@ant-design/icons";
import { Avatar, Button, Card, Checkbox, Form, Input, Radio, Table, Timeline } from "antd";
import { Link } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../../shared/hooks/usePermission";
import "./index.scss";

const itemColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product" },
  { title: "Đã mua", dataIndex: "bought", key: "bought", align: "right" },
  { title: "Hoàn", dataIndex: "quantity", key: "quantity", align: "right" },
  { title: "Tiền hoàn", dataIndex: "refund", key: "refund", align: "right" },
];

const steps = ["Khách gửi yêu cầu", "Cửa hàng duyệt", "Nhận và kiểm tra hàng", "Hoàn tiền và nhập lại kho"];

const progress = steps.map((step) => ({
  key: step,
  color: "gray",
  content: (
    <>
      <div className="admin-strong">{step}</div>
      <div className="admin-muted admin-xs">—</div>
    </>
  ),
}));

const decisions = [
  { value: "refund", label: "Hoàn tiền" },
  { value: "exchange", label: "Đổi size hoặc màu" },
  { value: "reject", label: "Từ chối" },
];

function ReturnDetail() {
  const { can } = usePermission();

  return (
    <div className="admin-return-detail">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/returns">Hoàn hàng</Link> / Chi tiết
          </>
        }
        title="Yêu cầu —"
        description="Đơn — · hoàn thành ngày —"
      />

      <div className="admin-grid-2-1 admin-return-detail__grid">
        <div className="admin-stack">
          <Card
            styles={{ body: { padding: 0 } }}
            title={<h2>Sản phẩm muốn hoàn</h2>}
            extra={<span className="admin-muted">—</span>}
          >
            <Table columns={itemColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 520 }} />
          </Card>

          <Card title={<h2>Lý do và minh chứng</h2>}>
            <p>
              <span className="admin-muted">Lý do:</span> <span className="admin-strong">—</span>
            </p>
            <p className="admin-return-detail__description">—</p>
            <div className="admin-return-detail__photos">
              {[1, 2].map((index) => (
                <div key={index} className="admin-return-detail__photo admin-muted admin-xs">
                  Ảnh {index}
                  <br />
                  khách gửi
                </div>
              ))}
            </div>
          </Card>

          <Card title={<h2>Tiến trình</h2>}>
            <Timeline className="admin-return-detail__progress" items={progress} />
          </Card>
        </div>

        <div className="admin-stack">
          <Card title={<h2>Quyết định</h2>}>
            <Form layout="vertical" component="div">
              <Form.Item>
                <Radio.Group className="admin-return-detail__decisions" options={decisions} />
              </Form.Item>
              <Form.Item label="Số tiền hoàn">
                <Input placeholder="—" />
              </Form.Item>
              <Form.Item label="Phản hồi cho khách">
                <Input.TextArea placeholder="Khách sẽ nhận nội dung này" style={{ height: 96 }} />
              </Form.Item>
              <Form.Item>
                <Checkbox>Nhập lại kho sau khi kiểm tra</Checkbox>
              </Form.Item>
              {can("return.approve") && (
                <Button type="primary" block icon={<CheckOutlined />}>
                  Duyệt yêu cầu
                </Button>
              )}
            </Form>
          </Card>

          <Card title={<h2>Khách hàng</h2>}>
            <div className="admin-return-detail__customer">
              <Avatar className="admin-person-avatar" size={36}>
                —
              </Avatar>
              <div>
                <div className="admin-strong">—</div>
                <div className="admin-muted admin-xs">—</div>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default ReturnDetail;
