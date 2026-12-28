import { PlusOutlined, SettingOutlined } from "@ant-design/icons";
import { Button, Card, Switch, Table } from "antd";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";

function Delivery() {
  const { can } = usePermission();
  const canUpdate = can("store_config.update");

  const carrierColumns = [
    { title: "Đơn vị", dataIndex: "name", key: "name" },
    { title: "Kết nối", dataIndex: "connection", key: "connection" },
    { title: "Tự tạo vận đơn", dataIndex: "autoCreate", key: "autoCreate" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: () => (
        <RowActions actions={canUpdate ? [{ key: "config", label: "Cấu hình", icon: <SettingOutlined /> }] : []} />
      ),
    },
  ];

  const feeColumns = [
    { title: "Phương thức", dataIndex: "method", key: "method" },
    { title: "Khu vực", dataIndex: "area", key: "area" },
    { title: "Phí", dataIndex: "fee", key: "fee", align: "right" },
    { title: "Miễn phí từ", dataIndex: "freeFrom", key: "freeFrom" },
    {
      title: "Bật",
      key: "enabled",
      align: "right",
      render: () => <Switch aria-label="Bật" disabled={!canUpdate} />,
    },
  ];

  const renderAddButton = (text) =>
    canUpdate && (
      <Button size="small" icon={<PlusOutlined />}>
        {text}
      </Button>
    );

  return (
    <div className="admin-delivery">
      <PageHeader
        title="Vận chuyển"
        description="Đơn vị giao hàng và phí hiển thị ở trang thanh toán."
        actions={canUpdate && <Button type="primary">Lưu thay đổi</Button>}
      />

      <div className="admin-stack">
        <Card
          styles={{ body: { padding: 0 } }}
          title={<h2>Đơn vị vận chuyển</h2>}
          extra={renderAddButton("Thêm đơn vị")}
        >
          <Table columns={carrierColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 800 }} />
        </Card>

        <Card styles={{ body: { padding: 0 } }} title={<h2>Phí giao hàng</h2>} extra={renderAddButton("Thêm mức phí")}>
          <Table columns={feeColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 800 }} />
        </Card>
      </div>
    </div>
  );
}

export default Delivery;
