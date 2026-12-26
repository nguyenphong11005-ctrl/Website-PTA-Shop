import { ConfigProvider, Layout, Menu } from "antd";
import { Outlet, useLocation, useNavigate } from "react-router";
import { ADMIN_MENU } from "../../shared/const/adminMenu";
import { adminAlert, adminTheme } from "../../shared/styles/theme";
import styles from "./index.module.scss";

function AdminLayout() {
  const { pathname } = useLocation();
  const navigate = useNavigate();

return (
    <ConfigProvider theme={adminTheme} alert={adminAlert}>
      <Layout className={styles.layout} style={{ minHeight: "100vh" }}>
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
    </ConfigProvider>
  );
}
export default AdminLayout;