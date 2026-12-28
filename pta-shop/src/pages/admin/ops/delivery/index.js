import { PlusOutlined } from "@ant-design/icons";
import { Button, Card, ConfigProvider, Table } from "antd";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

const carrierColumns = [
  { title: "Đơn vị", dataIndex: "name", key: "name", align: "center" },
  { title: "Kết nối", dataIndex: "connection", key: "connection", align: "center" },
  { title: "Tự tạo vận đơn", dataIndex: "autoCreate", key: "autoCreate", align: "center" },
  { title: "Trạng thái", dataIndex: "status", key: "status", align: "center" },
  { title: "Thao tác", key: "actions", align: "center" },
];

const feeColumns = [
  { title: "Phương thức", dataIndex: "method", key: "method", align: "center" },
  { title: "Khu vực", dataIndex: "area", key: "area", align: "center" },
  { title: "Phí", dataIndex: "fee", key: "fee", align: "center" },
  { title: "Miễn phí từ", dataIndex: "freeFrom", key: "freeFrom", align: "center" },
  { title: "Bật", dataIndex: "enabled", key: "enabled", align: "center" },
];

function Delivery() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="delivery">
        <PageHeader
          title="Vận chuyển"
          description="Đơn vị giao hàng và phí hiển thị ở trang thanh toán."
          actions={
            <Button type="primary">Lưu thay đổi</Button>
          }
        />

        <Card
          className="delivery__card"
          styles={{ body: { padding: 0 } }}
          title={<h2 className="delivery__card-title">Đơn vị vận chuyển</h2>}
          extra={<Button icon={<PlusOutlined />}>Thêm đơn vị</Button>}
        >
          <Table
            columns={carrierColumns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có đơn vị vận chuyển" }}
            pagination={false}
            scroll={{ x: 800 }}
          />
        </Card>

        <Card
          className="delivery__card"
          styles={{ body: { padding: 0 } }}
          title={<h2 className="delivery__card-title">Phí giao hàng</h2>}
          extra={<Button icon={<PlusOutlined />}>Thêm mức phí</Button>}
        >
          <Table
            columns={feeColumns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có mức phí" }}
            pagination={false}
            scroll={{ x: 800 }}
          />
        </Card>
      </div>
    </ConfigProvider>
  );
}

export default Delivery;
