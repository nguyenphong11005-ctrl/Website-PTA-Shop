import { ConfigProvider, Layout } from "antd";
import MenuSider from "../../shared/const/adminMenu";
import { adminTheme } from "../../shared/styles/theme";
import { MenuFoldOutlined } from "@ant-design/icons";
import Notify from "./notify";
import { useState } from "react";
import "../../shared/styles/admin/admin.scss";
import SearchAdmin from "./search";
import { Outlet } from "react-router";
const { Sider, Content } = Layout;

function AdminLayout() {
  
  const [collapsed, setCollapsed] = useState(false);

  const handleSearch = (value) => {
    console.log("Từ khóa tìm kiếm:", value);
    // Sau này bạn có thể lưu vào state, dispatch Redux hoặc gọi API tại đây
  };

return (
    <Layout >
      <ConfigProvider theme={adminTheme}>
        <Sider className="layout-default__sider" theme="light" width={252} collapsed={collapsed}>
          <div className={collapsed ? "sider-brand sider-brand--collapsed" : "sider-brand"}>
            <span className="sider-brand__logo">{collapsed ? "PTA" : "PTA Shop"}</span>
            {!collapsed && <span className="sider-brand__role">Quản trị</span>}
          </div>
          <MenuSider />
        </Sider>
      </ConfigProvider>
      <Layout>
        <header className="header">
          <div className="header__nav">
            <div className="header__nav-left">
              <div className="header__nav--collapse" onClick={() => setCollapsed(!collapsed)}>
                <MenuFoldOutlined />
              </div>
              <div className="header__nav--search">
                <SearchAdmin onSearch={handleSearch}/>
              </div>
            </div>
            <div className="header__nav-right">
              <Notify />
            </div>
          </div>
        </header>
        <Content className="layout-default__content">
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
}
export default AdminLayout;