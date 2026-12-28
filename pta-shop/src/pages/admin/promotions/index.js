import { CopyOutlined, DeleteOutlined, EditOutlined, PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import PromotionDrawer from "./PromotionDrawer";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "running", label: "Đang chạy", count: "—" },
  { key: "upcoming", label: "Sắp chạy", count: "—" },
  { key: "ended", label: "Đã kết thúc", count: "—" },
];

function Promotions() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("all");
  const [isOpen, setIsOpen] = useState(false);

  const actions = [
    can("promotion.update") && { key: "edit", label: "Sửa", icon: <EditOutlined /> },
    can("promotion.create") && { key: "copy", label: "Nhân bản", icon: <CopyOutlined /> },
    can("promotion.delete") && { key: "delete", label: "Xóa", icon: <DeleteOutlined />, danger: true },
  ].filter(Boolean);

  const columns = [
    { title: "Mã", dataIndex: "code", key: "code" },
    { title: "Ưu đãi", dataIndex: "offer", key: "offer" },
    { title: "Đơn tối thiểu", dataIndex: "minOrder", key: "minOrder", align: "right" },
    { title: "Đã dùng", dataIndex: "used", key: "used", align: "right" },
    { title: "Hết hạn", dataIndex: "endDate", key: "endDate" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    { title: "Thao tác", key: "actions", align: "right", render: () => <RowActions actions={actions} /> },
  ];

  return (
    <div className="admin-promotions">
      <PageHeader
        title="Khuyến mãi"
        description="Mã giảm giá áp dụng ở giỏ hàng và thanh toán."
        actions={
          can("promotion.create") && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsOpen(true)}>
              Tạo mã
            </Button>
          )
        }
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm mã hoặc tên chương trình"
        filters={<FilterSelect width={137} label="Mọi loại giảm" />}
        columns={columns}
        unit="mã"
      />

      <PromotionDrawer open={isOpen} onClose={() => setIsOpen(false)} />
    </div>
  );
}

export default Promotions;
