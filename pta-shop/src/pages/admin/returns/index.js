import { DownloadOutlined, EyeOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "pending", label: "Chờ duyệt", count: "—" },
  { key: "receiving", label: "Chờ nhận hàng", count: "—" },
  { key: "refunded", label: "Đã hoàn tiền", count: "—" },
  { key: "rejected", label: "Từ chối", count: "—" },
];

function Returns() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const columns = [
    { title: "Mã yêu cầu", dataIndex: "code", key: "code" },
    { title: "Đơn hàng", dataIndex: "orderCode", key: "orderCode" },
    { title: "Khách hàng", dataIndex: "customer", key: "customer" },
    { title: "Sản phẩm", dataIndex: "product", key: "product" },
    { title: "Lý do", dataIndex: "reason", key: "reason" },
    { title: "Tiền hoàn", dataIndex: "refund", key: "refund", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, request) => (
        <RowActions
          actions={[
            {
              key: "view",
              label: "Xem",
              icon: <EyeOutlined />,
              onClick: () => navigate(`/admin/returns/${request.id}`),
            },
          ]}
        />
      ),
    },
  ];

  return (
    <div className="admin-returns">
      <PageHeader
        title="Hoàn hàng"
        description="Duyệt yêu cầu đổi trả và hoàn tiền."
        actions={can("return.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm mã hoàn hàng, mã đơn, khách hàng"
        filters={<FilterSelect width={151} label="Mọi lý do" />}
        columns={columns}
        unit="yêu cầu"
      />
    </div>
  );
}

export default Returns;
