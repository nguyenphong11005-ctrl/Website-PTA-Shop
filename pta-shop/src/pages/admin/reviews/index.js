import { Button } from "antd";
import { useState } from "react";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "pending", label: "Chờ duyệt", count: "—" },
  { key: "visible", label: "Đang hiện", count: "—" },
  { key: "hidden", label: "Đã ẩn", count: "—" },
];

function Reviews() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("all");

  const renderActions = (_, review) =>
    can("review.approve") && (
      <div className="admin-reviews__actions">
        {review.status === "PENDING" ? (
          <>
            <Button size="small">Ẩn</Button>
            <Button size="small" type="primary">
              Duyệt
            </Button>
          </>
        ) : (
          <>
            <Button size="small">Trả lời</Button>
            <Button size="small">Ẩn</Button>
          </>
        )}
      </div>
    );

  const columns = [
    { title: "Sản phẩm", dataIndex: "product", key: "product" },
    { title: "Đánh giá", dataIndex: "rating", key: "rating" },
    { title: "Nội dung", dataIndex: "content", key: "content" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    { title: "Thao tác", key: "actions", align: "right", render: renderActions },
  ];

  return (
    <div className="admin-reviews">
      <PageHeader title="Đánh giá" description="Duyệt và trả lời đánh giá của khách đã mua." />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm theo sản phẩm, nội dung"
        filters={<FilterSelect width={119} label="Mọi số sao" />}
        columns={columns}
        unit="đánh giá"
      />
    </div>
  );
}

export default Reviews;
