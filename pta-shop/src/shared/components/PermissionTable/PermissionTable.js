import { Checkbox, Table } from "antd";
import { PERMISSION_ACTIONS, PERMISSION_GROUPS } from "../../const/permissions";
import "./PermissionTable.scss";

// Dòng nhóm trải hết bảng, dòng chức năng có ô tích theo danh sách hành động của nó
const rows = PERMISSION_GROUPS.flatMap((group) => [
  { key: group.label, label: group.label, isGroup: true },
  ...group.features,
]);

const columnCount = PERMISSION_ACTIONS.length + 2;

const hideInGroup = (row) => (row.isGroup ? { colSpan: 0 } : {});

const renderCheck = (row, action) =>
  row.actions.includes(action.key) ? (
    <Checkbox aria-label={`${action.label} ${row.label}`} />
  ) : (
    <span className="permission-table__none">–</span>
  );

const columns = [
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
    render: (_, row) => !row.isGroup && renderCheck(row, action),
  })),
  {
    title: "Tất cả",
    key: "all",
    align: "center",
    onCell: hideInGroup,
    render: (_, row) => !row.isGroup && <Checkbox aria-label={`Tất cả ${row.label}`} />,
  },
];

function PermissionTable() {
  return (
    <div className="permission-table">
      <Table
        columns={columns}
        dataSource={rows}
        rowKey="key"
        size="small"
        styles={{ body: { cell: { paddingBlock: 10 } } }}
        pagination={false}
        scroll={{ x: 900 }}
      />
    </div>
  );
}

export default PermissionTable;
