import {
  CreditCardOutlined,
  DeleteOutlined,
  DollarOutlined,
  EditOutlined,
  PlusOutlined,
  QrcodeOutlined,
} from "@ant-design/icons";
import { Button, Card, Switch, Table } from "antd";
import { useState } from "react";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import BankAccountModal from "./BankAccountModal";
import "./index.scss";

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
  const { can } = usePermission();
  const canUpdate = can("bank_account.update");
  const [isAdding, setIsAdding] = useState(false);

  const actions = [
    { key: "edit", label: "Sửa", icon: <EditOutlined /> },
    { key: "delete", label: "Xóa", icon: <DeleteOutlined />, danger: true },
  ];

  const accountColumns = [
    { title: "Ngân hàng", dataIndex: "bank", key: "bank" },
    { title: "Chủ tài khoản", dataIndex: "owner", key: "owner" },
    { title: "Số tài khoản", dataIndex: "number", key: "number" },
    { title: "Dùng cho", dataIndex: "purpose", key: "purpose" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    canUpdate && { title: "Thao tác", key: "actions", align: "right", render: () => <RowActions actions={actions} /> },
  ].filter(Boolean);

  return (
    <div className="admin-payment">
      <PageHeader
        title="Ngân hàng & thanh toán"
        description={
          canUpdate
            ? "Chỉ Superadmin được thay đổi tài khoản nhận tiền."
            : "Bạn chỉ có quyền xem. Liên hệ Superadmin để đổi tài khoản nhận tiền."
        }
        actions={
          canUpdate && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAdding(true)}>
              Thêm tài khoản
            </Button>
          )
        }
      />

      <div className="admin-stack">
        <Card styles={{ body: { padding: 0 } }} title={<h2>Tài khoản ngân hàng</h2>}>
          <Table columns={accountColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 900 }} />
        </Card>

        <Card title={<h2>Hình thức thanh toán</h2>}>
          {paymentMethods.map((method) => (
            <div className="admin-payment__method" key={method.key}>
              {method.icon}
              <div className="admin-payment__method-info">
                <div className="admin-strong">{method.name}</div>
                <div className="admin-muted admin-xs">{method.note}</div>
              </div>
              <Switch aria-label={method.name} disabled={!canUpdate} />
            </div>
          ))}
        </Card>
      </div>

      <BankAccountModal open={isAdding} onClose={() => setIsAdding(false)} />
    </div>
  );
}

export default InfoPayment;
