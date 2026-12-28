import { CheckOutlined, DownloadOutlined, EyeOutlined, SlidersOutlined, StopOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import CancelOrderModal from "./CancelOrderModal";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "pending", label: "Chờ xác nhận", count: "—" },
  { key: "confirmed", label: "Đã xác nhận", count: "—" },
  { key: "shipping", label: "Đang giao hàng", count: "—" },
  { key: "completed", label: "Hoàn thành", count: "—" },
  { key: "returned", label: "Đã trả hàng", count: "—" },
  { key: "cancelled", label: "Đã hủy", count: "—" },
];

function Orders() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [cancelingId, setCancelingId] = useState(null);

  const getActions = (order) =>
    [
      { key: "view", label: "Xem", icon: <EyeOutlined />, onClick: () => navigate(`/admin/orders/${order.id}`) },
      can("order.approve") && { key: "confirm", label: "Xác nhận đơn", icon: <CheckOutlined /> },
      can("order.delete") && {
        key: "cancel",
        label: "Hủy đơn",
        icon: <StopOutlined />,
        danger: true,
        onClick: () => setCancelingId(order.id),
      },
    ].filter(Boolean);

  const columns = [
    { title: "Mã đơn", dataIndex: "code", key: "code" },
    { title: "Khách hàng", dataIndex: "customer", key: "customer" },
    { title: "Sản phẩm", dataIndex: "product", key: "product" },
    { title: "Thanh toán", dataIndex: "payment", key: "payment" },
    { title: "Tổng tiền", dataIndex: "total", key: "total", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, order) => <RowActions actions={getActions(order)} />,
    },
  ];

  return (
    <div className="admin-orders">
      <PageHeader
        title="Đơn hàng"
        description="Từ — đến —"
        actions={can("order.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm mã đơn, tên hoặc số điện thoại khách"
        filters={
          <>
            <FilterSelect width={214} label="Mọi hình thức thanh toán" />
            <FilterSelect width={182} label="—" aria-label="Khoảng thời gian" />
            <Button icon={<SlidersOutlined />}>Lọc</Button>
          </>
        }
        columns={columns}
        rowSelection={{}}
        unit="đơn hàng"
      />

      <CancelOrderModal open={cancelingId !== null} onClose={() => setCancelingId(null)} />
    </div>
  );
}

export default Orders;
