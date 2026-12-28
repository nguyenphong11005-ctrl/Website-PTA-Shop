import {
  CreditCardOutlined,
  DollarOutlined,
  PlusOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";
import { Button, Card, ConfigProvider, Switch, Table } from "antd";
import { adminTheme } from "../../../../shared/styles/theme";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import "./index.scss";

const accountColumns = [
  { title: "Ngân hàng", dataIndex: "bank", key: "bank", align: "center" },
  { title: "Chủ tài khoản", dataIndex: "owner", key: "owner", align: "center" },
  { title: "Số tài khoản", dataIndex: "number", key: "number", align: "center" },
  { title: "Dùng cho", dataIndex: "purpose", key: "purpose", align: "center" },
  { title: "Trạng thái", dataIndex: "status", key: "status", align: "center" },
  { title: "Thao tác", key: "actions", align: "center" },
];

// Các hình thức cố định của hệ thống, chưa gắn trạng thái bật/tắt
const paymentMethods = [
  {
    key: "cod",
    icon: <DollarOutlined />,
    name: "Thanh toán khi nhận hàng (COD)",
    note: "Đơn vị vận chuyển thu hộ",
  },
  {
    key: "qr",
    icon: <QrcodeOutlined />,
    name: "Chuyển khoản QR",
    note: "Tự đối soát theo mã đơn",
  },
  {
    key: "card",
    icon: <CreditCardOutlined />,
    name: "Thẻ tín dụng / ghi nợ",
    note: "Qua cổng thanh toán, không lưu số thẻ",
  },
];

function InfoPayment() {
  return (
    <ConfigProvider theme={adminTheme}>
      <div className="payment">
        <PageHeader
          title="Ngân hàng & thanh toán"
          description="Chỉ Superadmin được thay đổi tài khoản nhận tiền."
          actions={
            <Button type="primary" icon={<PlusOutlined />}>
              Thêm tài khoản
            </Button>
          }
        />

        <Card
          className="payment__card"
          styles={{ body: { padding: 0 } }}
          title={<h2 className="payment__card-title">Tài khoản ngân hàng</h2>}
        >
          <Table
            columns={accountColumns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có tài khoản" }}
            pagination={false}
            scroll={{ x: 900 }}
          />
        </Card>

        <Card
          className="payment__card"
          title={<h2 className="payment__card-title">Hình thức thanh toán</h2>}
        >
          {paymentMethods.map((method) => (
            <div className="payment__method" key={method.key}>
              {method.icon}
              <div className="payment__method-info">
                <span className="payment__method-name">{method.name}</span>
                <span className="payment__method-note">{method.note}</span>
              </div>
              <Switch aria-label={method.name} />
            </div>
          ))}
        </Card>
      </div>
    </ConfigProvider>
  );
}

export default InfoPayment;
