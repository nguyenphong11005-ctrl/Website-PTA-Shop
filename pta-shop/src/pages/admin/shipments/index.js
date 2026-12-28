import { DownloadOutlined, EditOutlined, EyeOutlined, InboxOutlined, PlusOutlined, PrinterOutlined } from "@ant-design/icons";
import { Alert, Button } from "antd";
import { useState } from "react";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import CreateShipmentModal from "./CreateShipmentModal";
import ShipmentDrawer from "./ShipmentDrawer";

const tabs = [
  { key: "processing", label: "Đang xử lý", count: "—" },
  { key: "shipping", label: "Đang giao", count: "—" },
  { key: "failed", label: "Giao thất bại", count: "—" },
  { key: "delivered", label: "Giao thành công", count: "—" },
];

function Shipments() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("processing");
  const [isCreating, setIsCreating] = useState(false);
  const [trackingId, setTrackingId] = useState(null);

  const getActions = (shipment) =>
    [
      { key: "track", label: "Theo dõi", icon: <EyeOutlined />, onClick: () => setTrackingId(shipment.id) },
      can("shipment.update") && { key: "edit", label: "Sửa", icon: <EditOutlined /> },
      { key: "print", label: "In nhãn", icon: <PrinterOutlined /> },
    ].filter(Boolean);

  const columns = [
    { title: "Mã vận đơn", dataIndex: "code", key: "code" },
    { title: "Mã đơn", dataIndex: "orderCode", key: "orderCode" },
    { title: "Người nhận", dataIndex: "receiver", key: "receiver" },
    { title: "Đơn vị", dataIndex: "carrier", key: "carrier" },
    { title: "Thu hộ COD", dataIndex: "cod", key: "cod", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, shipment) => <RowActions actions={getActions(shipment)} />,
    },
  ];

  return (
    <div className="admin-shipments">
      <PageHeader
        title="Vận đơn"
        description="Theo dõi hàng đã bàn giao cho đơn vị vận chuyển."
        actions={
          <>
            {can("shipment.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
            {can("shipment.create") && (
              <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsCreating(true)}>
                Tạo vận đơn
              </Button>
            )}
          </>
        }
      />

      <div className="admin-stack">
        <Alert
          type="warning"
          showIcon
          icon={<InboxOutlined />}
          title="— đơn đã xác nhận chưa có vận đơn."
          action={
            can("shipment.create") && (
              <Button type="primary" size="small" onClick={() => setIsCreating(true)}>
                Tạo vận đơn
              </Button>
            )
          }
        />

        <ListCard
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          searchPlaceholder="Tìm mã vận đơn, mã đơn, số điện thoại"
          filters={
            <>
              <FilterSelect width={197} label="Mọi đơn vị vận chuyển" />
              <FilterSelect width={182} label="—" aria-label="Khoảng thời gian" />
            </>
          }
          columns={columns}
          unit="vận đơn"
        />
      </div>

      <CreateShipmentModal open={isCreating} onClose={() => setIsCreating(false)} />
      <ShipmentDrawer open={trackingId !== null} onClose={() => setTrackingId(null)} />
    </div>
  );
}

export default Shipments;
