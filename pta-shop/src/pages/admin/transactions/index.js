import { BankOutlined, CheckCircleOutlined, DownloadOutlined, WarningOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../shared/components/StatCard/StatCard";
import usePermission from "../../../shared/hooks/usePermission";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "matched", label: "Đã khớp", count: "—" },
  { key: "check", label: "Cần đối soát", count: "—" },
];

function Transactions() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("all");

  const columns = [
    { title: "Thời gian", dataIndex: "time", key: "time" },
    { title: "Tài khoản nhận", dataIndex: "account", key: "account" },
    { title: "Nội dung", dataIndex: "content", key: "content" },
    { title: "Số tiền", dataIndex: "amount", key: "amount", align: "right" },
    { title: "Đơn hàng", dataIndex: "orderCode", key: "orderCode" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      // Chỉ giao dịch chưa gắn được đơn mới có nút khớp
      render: (_, transaction) =>
        !transaction.orderCode && can("transaction.approve") && <Button size="small">Khớp đơn</Button>,
    },
  ];

  return (
    <div className="admin-transactions">
      <PageHeader
        title="Giao dịch ngân hàng"
        description="Đối soát tiền chuyển khoản với đơn hàng."
        actions={can("transaction.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
      />

      <div className="admin-stack">
        <div className="admin-grid-3">
          <StatCard title="Tiền vào tháng này" icon={<BankOutlined />} note="— giao dịch" />
          <StatCard title="Đã khớp đơn" icon={<CheckCircleOutlined />} note="— giao dịch" />
          <StatCard title="Cần đối soát" icon={<WarningOutlined />} note="— giao dịch sai nội dung" />
        </div>

        <ListCard
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          searchPlaceholder="Tìm mã đơn, nội dung, số tiền"
          filters={
            <>
              <FilterSelect width={138} label="Mọi tài khoản" />
              <FilterSelect width={182} label="—" aria-label="Khoảng thời gian" />
            </>
          }
          columns={columns}
          unit="giao dịch"
        />
      </div>
    </div>
  );
}

export default Transactions;
