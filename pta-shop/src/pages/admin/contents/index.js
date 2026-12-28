import { DeleteOutlined, EditOutlined, EyeOutlined, PlusOutlined } from "@ant-design/icons";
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
  { key: "page", label: "Trang", count: "—" },
  { key: "blog", label: "Blog", count: "—" },
  { key: "draft", label: "Bản nháp", count: "—" },
];

function Contents() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const getActions = (content) =>
    [
      can("content.update") && {
        key: "edit",
        label: "Sửa",
        icon: <EditOutlined />,
        onClick: () => navigate(`/admin/contents/${content.id}`),
      },
      { key: "view", label: "Xem", icon: <EyeOutlined /> },
      // Chỉ bài blog xóa được, trang cố định thì không
      content.type === "BLOG" &&
        can("content.delete") && { key: "delete", label: "Xóa", icon: <DeleteOutlined />, danger: true },
    ].filter(Boolean);

  const columns = [
    { title: "Tiêu đề", dataIndex: "title", key: "title" },
    { title: "Loại", dataIndex: "type", key: "type" },
    { title: "Đường dẫn", dataIndex: "path", key: "path" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, content) => <RowActions actions={getActions(content)} />,
    },
  ];

  return (
    <div className="admin-contents">
      <PageHeader
        title="Trang nội dung"
        description="Trang chính sách, giới thiệu và bài viết blog."
        actions={
          can("content.create") && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => navigate("/admin/contents/new")}>
              Viết bài mới
            </Button>
          )
        }
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm tiêu đề"
        filters={<FilterSelect width={100} label="Mọi loại" />}
        columns={columns}
        unit="trang"
      />
    </div>
  );
}

export default Contents;
