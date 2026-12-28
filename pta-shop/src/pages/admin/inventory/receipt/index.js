import { CheckOutlined, DeleteOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Card, DatePicker, Form, Input, Table } from "antd";
import { Link } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../../shared/components/RowActions/RowActions";
import usePermission from "../../../../shared/hooks/usePermission";
import "./index.scss";

const itemColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product" },
  { title: "Màu / Size", dataIndex: "variant", key: "variant" },
  { title: "Tồn hiện tại", dataIndex: "stock", key: "stock", align: "right" },
  {
    title: "Số lượng nhập",
    key: "quantity",
    align: "right",
    render: () => <Input className="admin-receipt__quantity" placeholder="—" aria-label="Số lượng nhập" />,
  },
  { title: "Sau nhập", dataIndex: "after", key: "after", align: "right" },
  {
    title: "",
    key: "actions",
    align: "right",
    render: () => <RowActions actions={[{ key: "remove", label: "Bỏ dòng", icon: <DeleteOutlined />, danger: true }]} />,
  },
];

const receiptColumns = [
  { title: "Mã phiếu", dataIndex: "code", key: "code" },
  { title: "Loại", dataIndex: "type", key: "type" },
  { title: "Số lượng", dataIndex: "quantity", key: "quantity", align: "right" },
  { title: "Người tạo", dataIndex: "creator", key: "creator" },
  { title: "Trạng thái", dataIndex: "status", key: "status" },
];

function InventoryReceipt() {
  const { can } = usePermission();

  return (
    <div className="admin-receipt">
      <PageHeader
        breadcrumb={
          <>
            <Link to="/admin/inventory">Tồn kho</Link> / Nhập kho
          </>
        }
        title="Phiếu nhập —"
        description="Tạo bởi —"
      />

      <div className="admin-grid-2-1 admin-receipt__grid">
        <div className="admin-stack">
          <Card
            styles={{ body: { padding: 0 } }}
            title={<h2>Sản phẩm nhập</h2>}
            extra={
              can("stock.create") && (
                <Button size="small" icon={<PlusOutlined />}>
                  Thêm sản phẩm
                </Button>
              )
            }
          >
            <Table columns={itemColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 640 }} />
          </Card>

          <Card styles={{ body: { padding: 0 } }} title={<h2>Phiếu gần đây</h2>}>
            <Table columns={receiptColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 560 }} />
          </Card>
        </div>

        <Card title={<h2>Thông tin phiếu</h2>} extra={<span className="admin-muted">—</span>}>
          <Form layout="vertical" component="div">
            <Form.Item label="Nhà cung cấp">
              <Input placeholder="[Tên nhà cung cấp]" />
            </Form.Item>
            <Form.Item label="Ngày nhập">
              <DatePicker className="admin-receipt__date" format="DD/MM/YYYY" placeholder="—" />
            </Form.Item>
            <Form.Item label="Ghi chú">
              <Input.TextArea placeholder="Không bắt buộc" style={{ height: 96 }} />
            </Form.Item>
          </Form>
          <div className="admin-total">
            <span>Tổng số lượng</span>
            <span>—</span>
          </div>
          {can("stock.approve") && (
            <div className="admin-receipt__actions">
              <Button type="primary" block icon={<CheckOutlined />}>
                Duyệt và cộng tồn
              </Button>
              <Button block>Từ chối</Button>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}

export default InventoryReceipt;
