import { DeleteOutlined, DownloadOutlined, EditOutlined, EyeOutlined, PlusOutlined } from "@ant-design/icons";
import { Button } from "antd";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import DeleteProductModal from "./DeleteProductModal";

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "selling", label: "Đang bán", count: "—" },
  { key: "out", label: "Hết hàng", count: "—" },
  { key: "draft", label: "Bản nháp", count: "—" },
];

function Products() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");
  const [deletingId, setDeletingId] = useState(null);

  const getActions = (product) =>
    [
      can("product.update") && {
        key: "edit",
        label: "Sửa",
        icon: <EditOutlined />,
        onClick: () => navigate(`/admin/products/${product.id}`),
      },
      { key: "view", label: "Xem", icon: <EyeOutlined />, href: "/", target: "_blank" },
      can("product.delete") && {
        key: "delete",
        label: "Xóa",
        icon: <DeleteOutlined />,
        danger: true,
        onClick: () => setDeletingId(product.id),
      },
    ].filter(Boolean);

  const columns = [
    { title: "Sản phẩm", dataIndex: "name", key: "name" },
    { title: "Danh mục", dataIndex: "category", key: "category" },
    { title: "Giá bán", dataIndex: "price", key: "price", align: "right" },
    { title: "Phân loại", dataIndex: "variants", key: "variants", align: "right" },
    { title: "Tồn kho", dataIndex: "stock", key: "stock", align: "right" },
    { title: "Đã bán", dataIndex: "sold", key: "sold", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, product) => <RowActions actions={getActions(product)} />,
    },
  ];

  return (
    <div className="admin-products">
      <PageHeader
        title="Sản phẩm"
        description="Thông tin, giá bán và phân loại theo màu, size."
        actions={
          <>
            {can("product.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
            {can("product.create") && (
              <Link to="/admin/products/new">
                <Button type="primary" icon={<PlusOutlined />} tabIndex={-1}>
                  Thêm sản phẩm
                </Button>
              </Link>
            )}
          </>
        }
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm tên hoặc mã sản phẩm"
        filters={
          <>
            <FilterSelect width={196} label="Mọi danh mục" />
            <FilterSelect width={135} label="Mới nhất" />
          </>
        }
        columns={columns}
        rowSelection={{}}
        unit="sản phẩm"
      />

      <DeleteProductModal open={deletingId !== null} onClose={() => setDeletingId(null)} />
    </div>
  );
}

export default Products;
