import {
  CloseCircleOutlined,
  DownloadOutlined,
  HistoryOutlined,
  HomeOutlined,
  InboxOutlined,
  PlusOutlined,
  SlidersOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import { Link } from "react-router";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import StatCard from "../../../shared/components/StatCard/StatCard";
import usePermission from "../../../shared/hooks/usePermission";
import AdjustStockModal from "./AdjustStockModal";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "low", label: "Sắp hết", count: "—" },
  { key: "out", label: "Hết hàng", count: "—" },
];

function Inventory() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("all");
  const [adjustingId, setAdjustingId] = useState(null);

  const columns = [
    { title: "Sản phẩm", dataIndex: "product", key: "product" },
    { title: "Màu", dataIndex: "color", key: "color" },
    { title: "Size", dataIndex: "size", key: "size" },
    { title: "Tồn thực tế", dataIndex: "stock", key: "stock", align: "right" },
    { title: "Đang giữ", dataIndex: "reserved", key: "reserved", align: "right" },
    { title: "Khả dụng", dataIndex: "available", key: "available", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, variant) => (
        <RowActions
          actions={[
            can("stock.update") && {
              key: "adjust",
              label: "Điều chỉnh",
              icon: <SlidersOutlined />,
              onClick: () => setAdjustingId(variant.id),
            },
            { key: "history", label: "Lịch sử", icon: <HistoryOutlined /> },
          ].filter(Boolean)}
        />
      ),
    },
  ];

  return (
    <div className="admin-inventory">
      <PageHeader
        title="Tồn kho"
        description="Tính theo từng cặp màu và size."
        actions={
          <>
            {can("stock.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
            {can("stock.create") && (
              <Link to="/admin/inventory/receipts/new">
                <Button type="primary" icon={<PlusOutlined />} tabIndex={-1}>
                  Nhập kho
                </Button>
              </Link>
            )}
          </>
        }
      />

      <div className="admin-stack">
        <div className="admin-grid-4">
          <StatCard title="Tổng tồn" icon={<HomeOutlined />} note="Sản phẩm trong kho" />
          <StatCard title="Đang giữ cho đơn" icon={<InboxOutlined />} note="Khả dụng: —" />
          <StatCard title="Sắp hết hàng" icon={<WarningOutlined />} note="Phân loại còn dưới 5" />
          <StatCard title="Hết hàng" icon={<CloseCircleOutlined />} note="Trên — phân loại" />
        </div>

        <ListCard
          tabs={tabs}
          activeTab={activeTab}
          onTabChange={setActiveTab}
          searchPlaceholder="Tìm sản phẩm, mã SKU"
          filters={
            <>
              <FilterSelect width={141} label="Mọi danh mục" />
              <FilterSelect width={101} label="Mọi size" />
            </>
          }
          columns={columns}
          unit="phân loại"
        />
      </div>

      <AdjustStockModal open={adjustingId !== null} onClose={() => setAdjustingId(null)} />
    </div>
  );
}

export default Inventory;
