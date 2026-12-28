import { Checkbox, Table } from "antd";
import { getFeatureCodes, PERMISSION_ACTIONS, PERMISSION_GROUPS } from "../../const/permissions";
import usePermission from "../../hooks/usePermission";
import "./PermissionTable.scss";

// Dòng nhóm trải hết bảng, dòng chức năng có ô tích theo danh sách hành động của nó
const rows = PERMISSION_GROUPS.flatMap((group) => [
  { key: group.label, label: group.label, isGroup: true },
  ...group.features,
]);

const columnCount = PERMISSION_ACTIONS.length + 2;

const hideInGroup = (row) => (row.isGroup ? { colSpan: 0 } : {});

// Chỉ cấp được quyền mình đang có
const getColumns = (can) => [
  {
    title: "Chức năng",
    key: "feature",
    width: "28%",
    onCell: (row) => (row.isGroup ? { colSpan: columnCount, className: "permission-table__group" } : {}),
    render: (_, row) => row.label,
  },
  ...PERMISSION_ACTIONS.map((action) => ({
    title: action.label,
    key: action.key,
    align: "center",
    onCell: hideInGroup,
    render: (_, row) => {
      if (row.isGroup) return null;
      if (!row.actions.includes(action.key)) return <span className="permission-table__none">–</span>;
      return <Checkbox aria-label={`${action.label} ${row.label}`} disabled={!can(`${row.key}.${action.key}`)} />;
    },
  })),
  {
    title: "Tất cả",
    key: "all",
    align: "center",
    onCell: hideInGroup,
    render: (_, row) =>
      !row.isGroup && (
        <Checkbox aria-label={`Tất cả ${row.label}`} disabled={!getFeatureCodes(row).every(can)} />
      ),
  },
];

function PermissionTable() {
  const { can } = usePermission();

  return (
    <div className="permission-table">
      <Table
        columns={getColumns(can)}
        dataSource={rows}
        rowKey="key"
        size="small"
        styles={{ body: { cell: { paddingBlock: 9 } } }}
        pagination={false}
        scroll={{ x: 900 }}
      />
    </div>
  );
}

export default PermissionTable;
