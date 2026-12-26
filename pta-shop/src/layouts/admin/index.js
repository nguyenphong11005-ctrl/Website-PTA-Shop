import { Layout, Menu } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router";
import { ADMIN_MENU } from "../../shared/const/adminMenu";

function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

return (
    <Layout style={{ minHeight: "100vh" }}>
      <Layout.Sider theme="light" breakpoint="lg" collapsedWidth={0}>
        <Menu
          mode="inline"
          items={ADMIN_MENU}
          selectedKeys={[pathname]}
          onClick={({ key }) => navigate(key)}
        />
      </Layout.Sider>
      <Layout.Content>
        <Outlet />
      </Layout.Content>
    </Layout>
  );
}
export default AdminLayout;