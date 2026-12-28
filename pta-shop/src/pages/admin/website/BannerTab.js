import { DeleteOutlined, EditOutlined, HolderOutlined } from "@ant-design/icons";
import { Card, Switch, Table } from "antd";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";

function BannerTab() {
  const { can } = usePermission();

  const actions = [
    can("banner.update") && { key: "edit", label: "Sửa", icon: <EditOutlined /> },
    can("banner.delete") && { key: "delete", label: "Xóa", icon: <DeleteOutlined />, danger: true },
  ].filter(Boolean);

  const columns = [
    { key: "drag", width: 56, render: () => <HolderOutlined /> },
    { title: "Banner", dataIndex: "title", key: "title" },
    { title: "Vị trí", dataIndex: "position", key: "position" },
    { title: "Liên kết", dataIndex: "link", key: "link" },
    {
      title: "Hiện",
      key: "visible",
      render: () => <Switch aria-label="Hiện" disabled={!can("banner.update")} />,
    },
    { title: "Thao tác", key: "actions", align: "right", render: () => <RowActions actions={actions} /> },
  ];

  return (
    <Card styles={{ body: { padding: 0 } }}>
      <Table columns={columns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 800 }} />
    </Card>
  );
}

export default BannerTab;
