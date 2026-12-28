import { InboxOutlined, LockOutlined, MessageOutlined, UndoOutlined, WalletOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Table } from "antd";
import { Link, useNavigate } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../../shared/components/StatCard/StatCard";
import usePermission from "../../../../shared/hooks/usePermission";
import "./index.scss";

const orderColumns = [
  { title: "Mã đơn", dataIndex: "code", key: "code" },
  { title: "Ngày", dataIndex: "date", key: "date" },
  { title: "Tổng tiền", dataIndex: "total", key: "total", align: "right" },
  { title: "Trạng thái", dataIndex: "status", key: "status" },
];

function CustomerDetail() {
  const { can } = usePermission();
  const navigate = useNavigate();

  return (
    <div className="admin-customer-detail">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/customers">Khách hàng</Link> / Chi tiết
          </>
        }
        title="—"
        description="— · —"
        actions={
          can("chat.create") && (
            <Button icon={<MessageOutlined />} onClick={() => navigate("/admin/chat")}>
              Nhắn tin
            </Button>
          )
        }
      />

      <div className="admin-grid-2-1 admin-customer-detail__grid">
        <div className="admin-stack">
          <div className="admin-grid-3">
            <StatCard title="Đơn trong tháng" icon={<InboxOutlined />} note="Trong tháng này" />
            <StatCard title="Chi tiêu trong tháng" icon={<WalletOutlined />} note="Không tính đơn hủy, trả" />
            <StatCard title="Yêu cầu hoàn hàng" icon={<UndoOutlined />} note="Đang chờ duyệt" />
          </div>

          <Card styles={{ body: { padding: 0 } }} title={<h2>Đơn hàng</h2>}>
            <Table columns={orderColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 480 }} />
          </Card>
        </div>

        <div className="admin-stack">
          <Card title={<h2>Địa chỉ</h2>}>—</Card>

          <Card title={<h2>Tài khoản</h2>}>
            <div className="admin-customer-detail__account">
              <div className="admin-kv">
                <div>
                  <span>Trạng thái</span>
                  <span>—</span>
                </div>
              </div>
              {can("customer.update") && (
                <>
                  <Button block>Gửi liên kết đặt lại mật khẩu</Button>
                  <Button block icon={<LockOutlined />}>
                    Khóa tài khoản
                  </Button>
                </>
              )}
            </div>
          </Card>

          <Card title={<h2>Ghi chú</h2>}>
            <Form layout="vertical" component="div">
              <Form.Item label="Chỉ nhân viên nhìn thấy" className="admin-customer-detail__note">
                <Input.TextArea placeholder="Nhập ghi chú" style={{ height: 96 }} />
              </Form.Item>
            </Form>
          </Card>
        </div>
      </div>
    </div>
  );
}

export default CustomerDetail;
