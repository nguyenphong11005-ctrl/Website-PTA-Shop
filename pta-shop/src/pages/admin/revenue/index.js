import {
  AccountBookOutlined,
  DownloadOutlined,
  InboxOutlined,
  RollbackOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import { Button, Card, Select, Table } from "antd";
import BarChart from "../../../shared/components/BarChart/BarChart";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../shared/components/StatCard/StatCard";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const paymentColumns = [
  { title: "Hình thức", dataIndex: "method", key: "method" },
  { title: "Số đơn", dataIndex: "orders", key: "orders", align: "right" },
  { title: "Doanh thu", dataIndex: "revenue", key: "revenue", align: "right" },
  { title: "Tỷ trọng", dataIndex: "ratio", key: "ratio", align: "right" },
];

const productColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product", width: "42%" },
  { title: "Danh mục", dataIndex: "category", key: "category" },
  { title: "Đã bán", dataIndex: "sold", key: "sold", align: "right" },
  { title: "Tiền hàng", dataIndex: "amount", key: "amount", align: "right" },
  { title: "Tồn khả dụng", dataIndex: "stock", key: "stock", align: "right" },
];

const renderTotalRow = () => (
  <Table.Summary.Row>
    <Table.Summary.Cell index={0} className="admin-td admin-strong">
      Tổng
    </Table.Summary.Cell>
    {[1, 2, 3].map((index) => (
      <Table.Summary.Cell key={index} index={index} align="right" className="admin-td admin-strong">
        —
      </Table.Summary.Cell>
    ))}
  </Table.Summary.Row>
);

function Revenue() {
  const { can } = usePermission();

  return (
    <div className="admin-revenue">
      <PageHeader
        title="Báo cáo doanh thu"
        description="Số liệu toàn cửa hàng"
        actions={can("report.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
      />

      <div className="admin-stack">
        <Card styles={{ body: { padding: "14px 20px" } }}>
          <div className="admin-revenue__filters">
            <span className="admin-strong">Khoảng thời gian</span>
            <Select className="admin-sel admin-revenue__range" placeholder="—" />
            <Select className="admin-sel admin-revenue__group" placeholder="Theo ngày" />
            <Select className="admin-sel admin-revenue__category" placeholder="Mọi danh mục" />
            <Select className="admin-sel admin-revenue__method" placeholder="Mọi hình thức thanh toán" />
          </div>
        </Card>

        <div className="admin-grid-4">
          <StatCard title="Doanh thu" icon={<WalletOutlined />} note="Không tính đơn hủy và đơn đã trả" />
          <StatCard title="Đơn hợp lệ" icon={<InboxOutlined />} note="Trên tổng — đơn" />
          <StatCard
            title="Giá trị trung bình / đơn"
            icon={<AccountBookOutlined />}
            note="Doanh thu chia số đơn hợp lệ"
          />
          <StatCard title="Tỷ lệ hủy và trả" icon={<RollbackOutlined />} note="— hủy, — trả hàng" />
        </div>

        <Card title={<h2>Doanh thu theo ngày, tháng này</h2>}>
          <BarChart />
        </Card>

        <div className="admin-grid-2">
          <Card title={<h2>Tiền hàng theo danh mục</h2>}>
            <div className="admin-revenue__category-chart">—</div>
            <p className="admin-muted admin-xs">
              Tổng tiền hàng —. Cộng phí giao —, trừ giảm giá — ra doanh thu.
            </p>
          </Card>
          <Card styles={{ body: { padding: 0 } }} title={<h2>Theo hình thức thanh toán</h2>}>
            <Table
              columns={paymentColumns}
              dataSource={[]}
              rowKey="id"
              pagination={false}
              summary={renderTotalRow}
              scroll={{ x: 420 }}
            />
          </Card>
        </div>

        <Card styles={{ body: { padding: 0 } }} title={<h2>Sản phẩm bán chạy</h2>}>
          <Table columns={productColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 800 }} />
        </Card>
      </div>
    </div>
  );
}

export default Revenue;
