import {
  BarChartOutlined,
  InboxOutlined,
  MessageOutlined,
  RollbackOutlined,
  StarOutlined,
  TruckOutlined,
  WalletOutlined,
  WarningOutlined,
} from "@ant-design/icons";
import { Card, Table } from "antd";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import BarChart from "../../../shared/components/BarChart/BarChart";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../shared/components/StatCard/StatCard";
import { getAccountList, getRoleList } from "../../../shared/api/admin/accountApi";
import { ROLE_LABELS } from "../../../shared/const/roles";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const orderColumns = [
  { title: "Mã đơn", dataIndex: "code", key: "code" },
  { title: "Khách hàng", dataIndex: "customer", key: "customer" },
  { title: "Tổng tiền", dataIndex: "total", key: "total", align: "right" },
  { title: "Trạng thái", dataIndex: "status", key: "status" },
];

const stockColumns = [
  { title: "Sản phẩm", dataIndex: "product", key: "product" },
  { title: "Còn", dataIndex: "stock", key: "stock", align: "right" },
];

const activityColumns = [
  { title: "Thời gian", dataIndex: "time", key: "time" },
  { title: "Người thực hiện", dataIndex: "user", key: "user" },
  { title: "Thao tác", dataIndex: "action", key: "action" },
  { title: "Chi tiết", dataIndex: "detail", key: "detail" },
];

const todoItems = [
  { label: "Đơn chờ xác nhận", icon: <InboxOutlined />, to: "/admin/orders", permission: "order.view" },
  {
    label: "Đơn đã xác nhận, chưa có vận đơn",
    icon: <TruckOutlined />,
    to: "/admin/shipments",
    permission: "shipment.view",
  },
  { label: "Yêu cầu hoàn hàng mới", icon: <RollbackOutlined />, to: "/admin/returns", permission: "return.view" },
  { label: "Tin nhắn chưa trả lời", icon: <MessageOutlined />, to: "/admin/chat", permission: "chat.view" },
  { label: "Đánh giá chờ duyệt", icon: <StarOutlined />, to: "/admin/reviews", permission: "review.view" },
  { label: "Phân loại sắp hết hàng", icon: <WarningOutlined />, to: "/admin/inventory", permission: "stock.view" },
];

const accountStats = [
  { label: "Tài khoản" },
  { label: "Hoạt động", status: "active" },
  { label: "Chờ kích hoạt", status: "pending" },
  { label: "Đã khóa", status: "locked" },
];

// Khi API chưa trả về vẫn hiện đủ tên vai trò
const defaultRoles = Object.entries(ROLE_LABELS).map(([key, name]) => ({ id: key, key, name }));

const cardTitle = (text) => <h2>{text}</h2>;

const cardLink = (to, text) => (
  <Link className="admin-link" to={to}>
    {text}
  </Link>
);

function Dashboard() {
  const { can } = usePermission();
  const [data, setData] = useState({ accounts: [], roles: [] });
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;
    Promise.all([getAccountList(), getRoleList()])
      .then(([accounts, roles]) => !ignore && setData({ accounts, roles }))
      .catch(() => !ignore && setError("Không tải được dữ liệu"))
      .finally(() => !ignore && setIsLoading(false));
    return () => {
      ignore = true;
    };
  }, []);

  const isReady = !isLoading && !error;
  const roles = data.roles.length > 0 ? data.roles : defaultRoles;

  const countAccounts = (field, value) => {
    if (!isReady) return "—";
    if (!value) return data.accounts.length;
    return data.accounts.filter((account) => account[field] === value).length;
  };

  return (
    <div className="admin-dashboard">
      <PageHeader title="Tổng quan" description="Cập nhật lúc —" />

      <div className="admin-stack">
        <div className="admin-grid-4">
          {can("report.view") && (
            <>
              <StatCard title="Doanh thu hôm nay" icon={<WalletOutlined />} note="Hôm trước: —" />
              <StatCard title="Doanh thu tháng này" icon={<BarChartOutlined />} note="— đơn hợp lệ" />
            </>
          )}
          {can("order.view") && (
            <>
              <StatCard title="Đơn mới hôm nay" icon={<InboxOutlined />} note="Tháng này: — đơn" />
              {!can("report.view") && (
                <StatCard title="Chờ xác nhận" icon={<InboxOutlined />} note="Cần xử lý" />
              )}
              <StatCard title="Đang giao" icon={<TruckOutlined />} note="Đơn đang trên đường" />
            </>
          )}
        </div>

        <div className="admin-grid-2-1">
          {can("report.view") && (
            <Card
              title={cardTitle("Doanh thu 7 ngày gần nhất")}
              extra={cardLink("/admin/revenue", "Xem báo cáo")}
            >
              <BarChart />
            </Card>
          )}
          <Card title={cardTitle("Cần xử lý")}>
            {todoItems
              .filter((item) => can(item.permission))
              .map((item) => (
                <Link key={item.label} className="admin-dashboard__todo" to={item.to}>
                  <span className="admin-dashboard__todo-label">
                    <span className="admin-dashboard__todo-icon">{item.icon}</span>
                    {item.label}
                  </span>
                  <span className="admin-strong">—</span>
                </Link>
              ))}
          </Card>
        </div>

        <div className="admin-grid-2-1">
          {can("order.view") && (
            <Card
              styles={{ body: { padding: 0 } }}
              title={cardTitle("Đơn hàng mới nhất")}
              extra={cardLink("/admin/orders", "Xem tất cả")}
            >
              <Table columns={orderColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 520 }} />
            </Card>
          )}
          {can("stock.view") && (
            <Card
              styles={{ body: { padding: 0 } }}
              title={cardTitle("Sắp hết hàng")}
              extra={cardLink("/admin/inventory", "Xem kho")}
            >
              <Table columns={stockColumns} dataSource={[]} rowKey="id" pagination={false} />
            </Card>
          )}
        </div>

        <div className="admin-grid-2-1">
          {can("audit_log.view") && (
            <Card
              styles={{ body: { padding: 0 } }}
              title={cardTitle("Hoạt động gần đây")}
              extra={cardLink("/admin/audit-log", "Xem nhật ký")}
            >
              <Table columns={activityColumns} dataSource={[]} rowKey="id" pagination={false} scroll={{ x: 520 }} />
            </Card>
          )}
          {can("manager_account.view") && (
            <Card
              title={cardTitle("Tài khoản theo vai trò")}
              extra={cardLink("/admin/account", "Quản lý")}
            >
              <div className="admin-dashboard__stats">
                {accountStats.map((stat) => (
                  <div key={stat.label}>
                    <strong className="admin-dashboard__stat-value">
                      {countAccounts("status", stat.status)}
                    </strong>
                    <span className="admin-muted admin-xs">{stat.label}</span>
                  </div>
                ))}
              </div>
              {roles.map((role) => (
                <div className="admin-dashboard__role" key={role.id}>
                  <span>{role.name}</span>
                  <span className="admin-strong">{countAccounts("role", role.key)}</span>
                </div>
              ))}
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
