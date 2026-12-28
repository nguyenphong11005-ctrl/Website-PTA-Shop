import { DownloadOutlined, EditOutlined, EyeOutlined, LockOutlined, PlusOutlined } from "@ant-design/icons";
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
  { key: "active", label: "Đang hoạt động", count: "—" },
  { key: "locked", label: "Đã khóa", count: "—" },
];

function Customers() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("all");

  const getActions = (customer) =>
    [
      { key: "view", label: "Xem", icon: <EyeOutlined />, onClick: () => navigate(`/admin/customers/${customer.id}`) },
      can("customer.update") && { key: "edit", label: "Sửa", icon: <EditOutlined /> },
      can("customer.update") && { key: "lock", label: "Khóa", icon: <LockOutlined /> },
    ].filter(Boolean);

  const columns = [
    { title: "Khách hàng", dataIndex: "name", key: "name" },
    { title: "Điện thoại", dataIndex: "phone", key: "phone" },
    { title: "Đơn trong tháng", dataIndex: "orderCount", key: "orderCount", align: "right" },
    { title: "Chi tiêu trong tháng", dataIndex: "spent", key: "spent", align: "right" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, customer) => <RowActions actions={getActions(customer)} />,
    },
  ];

  return (
    <div className="admin-customers">
      <PageHeader
        title="Khách hàng"
        description="Tài khoản và lịch sử mua của khách."
        actions={
          <>
            {can("customer.export") && <Button icon={<DownloadOutlined />}>Xuất Excel</Button>}
            {can("customer.create") && (
              <Button type="primary" icon={<PlusOutlined />}>
                Thêm khách hàng
              </Button>
            )}
          </>
        }
      />

      <ListCard
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm tên, email, số điện thoại"
        filters={<FilterSelect width={173} label="Chi tiêu nhiều nhất" />}
        columns={columns}
        unit="khách hàng"
      />
    </div>
  );
}

export default Customers;
