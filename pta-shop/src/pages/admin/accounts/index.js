import { EditOutlined, EyeOutlined, KeyOutlined, LockOutlined, PlusOutlined } from "@ant-design/icons";
import { Button, Form, Input } from "antd";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { getAccountList, getRoleList } from "../../../shared/api/admin/accountApi";
import ConfirmModal from "../../../shared/components/ConfirmModal/ConfirmModal";
import FilterSelect from "../../../shared/components/FilterSelect/FilterSelect";
import ListCard from "../../../shared/components/ListCard/ListCard";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import PersonCell from "../../../shared/components/PersonCell/PersonCell";
import RowActions from "../../../shared/components/RowActions/RowActions";
import usePermission from "../../../shared/hooks/usePermission";
import AccountFormModal from "./AccountFormModal";

const items = [
  {
    accounts: [],
    roles: [],
  },
];

const tabs = [
  { key: "all", label: "Tất cả", count: "—" },
  { key: "manager", label: "Quản lý cửa hàng", count: "—", permission: "manager_account.view" },
  { key: "staff", label: "Nhân viên", count: "—", permission: "manager_account.view" },
  { key: "locked", label: "Đã khóa", count: "—" },
];

function Accounts() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [, setData] = useState(items);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [isAdding, setIsAdding] = useState(false);
  const [lockingId, setLockingId] = useState(null);

  useEffect(() => {
    let ignore = false;
    Promise.all([getAccountList(), getRoleList()])
      .then(([accounts, roles]) => !ignore && setData({accounts, roles}))
      .catch(() => !ignore && setError("Không tải được dữ liệu"))
      .finally(() => !ignore && setIsLoading(false));
    return () => {
      ignore = true
    };
  }, [])

  // Tài khoản hệ thống chỉ được xem
  const getActions = (account) =>
    account.isSystem
      ? [{ key: "view", label: "Xem", icon: <EyeOutlined /> }]
      : [
          can("staff.update") && { key: "edit", label: "Sửa", icon: <EditOutlined /> },
          can("staff.grant") && {
            key: "grant",
            label: "Phân quyền",
            icon: <KeyOutlined />,
            onClick: () => navigate(`/admin/account/${account.id}/permissions`),
          },
          can("staff.update") && {
            key: "lock",
            label: "Khóa",
            icon: <LockOutlined />,
            onClick: () => setLockingId(account.id),
          },
        ].filter(Boolean);

  const columns = [
    {
      title: "Tài khoản",
      dataIndex: "account",
      key: "account",
      render: (_, account) => <PersonCell name={account.fullname} note={account.email} />,
    },
    { title: "Vai trò", dataIndex: "role", key: "role" },
    { title: "Quyền", dataIndex: "permission", key: "permission" },
    { title: "Trạng thái", dataIndex: "status", key: "status" },
    { title: "Đăng nhập gần nhất", dataIndex: "lastLogin", key: "lastLogin" },
    {
      title: "Thao tác",
      key: "actions",
      align: "right",
      render: (_, account) => <RowActions actions={getActions(account)} />,
    },
  ];

  return (
    <div className="admin-accounts">
      <PageHeader
        title="Tài khoản quản trị"
        description="Tạo, phân vai trò và khóa tài khoản của quản lý, nhân viên."
        actions={
          can("staff.create") && (
            <Button type="primary" icon={<PlusOutlined />} onClick={() => setIsAdding(true)}>
              Thêm tài khoản
            </Button>
          )
        }
      />

      <ListCard
        tabs={tabs.filter((tab) => can(tab.permission))}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        searchPlaceholder="Tìm tên, email"
        filters={
          <>
            <FilterSelect width={181} label="Mọi vai trò" />
            <FilterSelect width={142} label="Mọi trạng thái" />
          </>
        }
        columns={columns}
        loading={isLoading}
        unit="tài khoản"
      />

      <AccountFormModal open={isAdding} onClose={() => setIsAdding(false)} />

      <ConfirmModal
        open={lockingId !== null}
        title="Khóa tài khoản —?"
        description="Người này bị đăng xuất ngay và không thể đăng nhập cho đến khi được mở khóa. Dữ liệu và lịch sử thao tác được giữ lại."
        confirmText="Khóa tài khoản"
        confirmIcon={<LockOutlined />}
        onCancel={() => setLockingId(null)}
      >
        <Form layout="vertical" component="div">
          <Form.Item label="Lý do khóa" required>
            <Input.TextArea placeholder="Nhập lý do" style={{ height: 96 }} />
          </Form.Item>
        </Form>
      </ConfirmModal>
    </div>
  );
}

export default Accounts;
