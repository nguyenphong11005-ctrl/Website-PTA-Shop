import {
  DollarOutlined,
  DownloadOutlined,
  InboxOutlined,
  UndoOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  DatePicker,
  Empty,
  Row,
  Select,
  Table,
} from "antd";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../../shared/components/StatCard/StatCard";
import { adminTheme } from "../../../../shared/styles/theme";
import "./index.scss";

const paymentColumns = [
  { title: "Hình thức", dataIndex: "method", key: "method", align: "center" },
  { title: "Số đơn", dataIndex: "orders", key: "orders", align: "center" },
  { title: "Doanh thu", dataIndex: "revenue", key: "revenue", align: "center" },
  { title: "Tỷ trọng", dataIndex: "ratio", key: "ratio", align: "center" },
];

const productColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product", align: "center" },
  { title: "Danh mục", dataIndex: "category", key: "category", align: "center" },
  { title: "Đã bán", dataIndex: "sold", key: "sold", align: "center" },
  { title: "Tiền hàng", dataIndex: "amount", key: "amount", align: "center" },
  { title: "Tồn khả dụng", dataIndex: "stock", key: "stock", align: "center" },
];

function Revenue() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="revenue">
        <PageHeader
          title="Báo cáo doanh thu"
          description="Số liệu toàn cửa hàng"
          actions={<Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
        />

        <Card className="revenue__section">
          <div className="revenue__filters">
            <span className="revenue__filters-label">Khoảng thời gian</span>
            <DatePicker.RangePicker
              format="DD/MM/YYYY"
              placeholder={["Từ ngày", "Đến ngày"]}
            />
            <Select className="revenue__select" placeholder="Theo ngày" />
            <Select className="revenue__select" placeholder="Mọi danh mục" />
            <Select
              className="revenue__select"
              placeholder="Mọi hình thức thanh toán"
            />
          </div>
        </Card>

        <Row gutter={[16, 16]} className="revenue__section">
          <Col xs={24} sm={12} xl={6}>
            <StatCard
              title="Doanh thu"
              icon={<WalletOutlined />}
              note="Không tính đơn hủy và đơn đã trả"
            />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard title="Đơn hợp lệ" icon={<InboxOutlined />} />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard
              title="Giá trị trung bình / đơn"
              icon={<DollarOutlined />}
              note="Doanh thu chia số đơn hợp lệ"
            />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard title="Tỷ lệ hủy và trả" icon={<UndoOutlined />} />
          </Col>
        </Row>

        <Card
          className="revenue__section"
          title={<h2 className="revenue__card-title">Doanh thu theo ngày</h2>}
        >
          <div className="revenue__chart">
            <Empty description="Chưa có biểu đồ" />
          </div>
        </Card>

        <Row gutter={[20, 20]} className="revenue__section">
          <Col xs={24} lg={12}>
            <Card
              className="revenue__card"
              title={
                <h2 className="revenue__card-title">
                  Tiền hàng theo danh mục
                </h2>
              }
            >
              <Empty description="Chưa có dữ liệu" />
            </Card>
          </Col>
          <Col xs={24} lg={12}>
            <Card
              className="revenue__card"
              styles={{ body: { padding: 0 } }}
              title={
                <h2 className="revenue__card-title">
                  Theo hình thức thanh toán
                </h2>
              }
            >
              <Table
                columns={paymentColumns}
                dataSource={[]}
                rowKey="id"
                locale={{ emptyText: "Chưa có dữ liệu" }}
                pagination={false}
                scroll={{ x: 420 }}
              />
            </Card>
          </Col>
        </Row>

        <Card
          styles={{ body: { padding: 0 } }}
          title={<h2 className="revenue__card-title">Sản phẩm bán chạy</h2>}
        >
          <Table
            columns={productColumns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có sản phẩm" }}
            pagination={false}
            scroll={{ x: 800 }}
          />
        </Card>
      </div>
    </ConfigProvider>
  );
}

export default Revenue;
