import { Button, ConfigProvider, Layout } from "antd";
import MenuSider from "../../shared/const/adminMenu";
import { adminAlert, adminTheme, storeTheme } from "../../shared/styles/theme";
import { ExportOutlined, MenuFoldOutlined } from "@ant-design/icons";
import Notify from "./notify";
import HeaderAccount from "./account";
import { useState } from "react";
import "../../shared/styles/admin/admin.scss";
import styles from "./index.module.scss";
import SearchAdmin from "./search";
import { Outlet } from "react-router";
const { Sider, Content } = Layout;

// area: "system" là Superadmin, "store" là khu cửa hàng (/manager)
function AdminLayout({ area = "system" }) {
  const [collapsed, setCollapsed] = useState(false);
  const isStore = area === "store";
  const getClassName = (name) => (isStore ? `${name} ${name}--store` : name);

  // Khu cửa hàng gắn theme cho cả khung nên trang trong /manager không cần bọc ConfigProvider.
  // Superadmin giữ như cũ: khung chỉ bọc thanh bên, từng trang tự bọc adminTheme.
  return (
    <ConfigProvider
      theme={isStore ? storeTheme : undefined}
      alert={isStore ? adminAlert : undefined}
    >
      <Layout className={isStore ? styles.layout : undefined}>
        <ConfigProvider theme={isStore ? storeTheme : adminTheme}>
          <Sider
            className={getClassName("layout-default__sider")}
            theme="light"
            width={252}
            collapsed={collapsed}
          >
            <div className={collapsed ? "sider-brand sider-brand--collapsed" : "sider-brand"}>
              <span className="sider-brand__logo">{collapsed ? "PTA" : "PTA Shop"}</span>
              {!collapsed && (
                <span className="sider-brand__role">{isStore ? "Cửa hàng" : "Quản trị"}</span>
              )}
            </div>
            <MenuSider area={area} />
          </Sider>
        </ConfigProvider>
        <Layout>
          <header className={getClassName("header")}>
            <div className="header__nav">
              <div className="header__nav-left">
                <div className="header__nav--collapse" onClick={() => setCollapsed(!collapsed)}>
                  <MenuFoldOutlined />
                </div>
                <div className="header__nav--search">
                  <SearchAdmin isRounded={!isStore} />
                </div>
              </div>
              <div className="header__nav-right">
                {isStore ? (
                  <>
                    <Button
                      type="text"
                      icon={<ExportOutlined />}
                      href="/"
                      target="_blank"
                      rel="noreferrer"
                      aria-label="Mở website"
                    />
                    <Notify area="store" title="Thông báo" actionText="Đánh dấu đã đọc" items={[]} />
                    <HeaderAccount />
                  </>
                ) : (
                  <Notify />
                )}
              </div>
            </div>
          </header>
          <Content className={getClassName("layout-default__content")}>
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
export default AdminLayout;
