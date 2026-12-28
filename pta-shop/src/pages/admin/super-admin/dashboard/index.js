import {
  InboxOutlined,
  KeyOutlined,
  TeamOutlined,
  WalletOutlined,
} from "@ant-design/icons";
import {
  Button,
  Card,
  Col,
  ConfigProvider,
  Empty,
  Row,
  Table,
} from "antd";
import { Link } from "react-router";
import PageHeader from "../../../../shared/components/PageHeader/PageHeader";
import StatCard from "../../../../shared/components/StatCard/StatCard";
import { adminTheme } from "../../../../shared/styles/theme";
import "./index.scss";
import { useEffect, useState } from "react";
import {
  getAccountList,
  getRoleList,
} from "../../../../shared/api/super-admin/accountApi";

const activityColumns = [
  { title: "Thời gian", dataIndex: "time", key: "time", align: "center" },
  { title: "Người thực hiện", dataIndex: "user", key: "user", align: "center" },
  { title: "Thao tác", dataIndex: "action", key: "action", align: "center" },
  { title: "Chức năng", dataIndex: "feature", key: "feature", align: "center" },
  { title: "Chi tiết", dataIndex: "detail", key: "detail", align: "center" },
];

function Dashboard() {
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

  console.log(data);

  const isReady = !isLoading && !error;

  //tính tổng tài khoản
  const countStatus = (status) => {
    return data.accounts.filter((data) => data.status === status).length;
  };

  //tính tổng role 
  const countRole = (key) => {
    return data.accounts.filter((data) => data.role === key).length;
  };

  return (
    <ConfigProvider theme={adminTheme}>
      <div className="dashboard">
        <PageHeader title="Tổng quan hệ thống" description="Cập nhật lúc —" />

        <Row gutter={[16, 16]} className="dashboard__row">
          <Col xs={24} sm={12} xl={6}>
            <StatCard title="Doanh thu" icon={<WalletOutlined />} />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard title="Tổng đơn hàng" icon={<InboxOutlined />} />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard
              title="Tài khoản quản trị"
              icon={<TeamOutlined />}
              note={
                isReady
                  ? `${countStatus("active")} đang hoạt động, ${countStatus("locked")} khóa, ${countStatus("pending")} chờ kích hoạt`
                  : undefined
              }
              value={isReady ? data.accounts.length : undefined}
            />
          </Col>
          <Col xs={24} sm={12} xl={6}>
            <StatCard
              title="Vai trò"
              icon={<KeyOutlined />}
              value={isReady ? data.roles.length : undefined}
            />
          </Col>
        </Row>

        <Row gutter={[20, 20]} className="dashboard__row">
          <Col xs={24} lg={16}>
            <Card
              className="dashboard__card"
              title={
                <h2 className="dashboard__card-title">
                  Doanh thu 7 ngày gần nhất
                </h2>
              }
              extra={<Link to="/admin/revenue">Xem báo cáo</Link>}
            >
              <div className="dashboard__chart">
                <Empty description="Chưa có biểu đồ" />
              </div>
            </Card>
          </Col>
          <Col xs={24} lg={8}>
            <Card
              className="dashboard__card"
              title={
                <h2 className="dashboard__card-title">
                  Tài khoản theo vai trò
                </h2>
              }
              extra={<Link to="/admin/account">Quản lý</Link>}
            >
              {data.roles.length === 0 ? (
                <>
                  <Empty description="Chưa có dữ liệu" />
                </>
              ) : (
                data.roles.map((item) => (
                  <div className="dashboard__role" key={item.id}>
                    <span>{item.name}</span>
                    <strong>{countRole(item.key)}</strong>
                  </div>
                ))
              )}
            </Card>
          </Col>
        </Row>

        <Card
          styles={{ body: { padding: 0 } }}
          title={<h2 className="dashboard__card-title">Hoạt động gần đây</h2>}
          extra={<Button type="link">Xem nhật ký</Button>}
        >
          <Table
            columns={activityColumns}
            dataSource={[]}
            rowKey="id"
            locale={{ emptyText: "Chưa có hoạt động" }}
            pagination={false}
            scroll={{ x: 800 }}
          />
        </Card>
      </div>
    </ConfigProvider>
  );
}

export default Dashboard;
