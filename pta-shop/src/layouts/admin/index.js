import { Button, ConfigProvider, Drawer, Layout } from "antd";
import { ExportOutlined, MenuOutlined } from "@ant-design/icons";
import { useState } from "react";
import { Outlet, useLocation } from "react-router";
import MenuSider from "../../shared/const/adminMenu";
import { adminAlert, adminTheme } from "../../shared/styles/theme";
import HeaderAccount from "./account";
import Notify from "./notify";
import SearchAdmin from "./search";
import styles from "./index.module.scss";
import "../../shared/styles/admin/admin.scss";

const { Sider, Content } = Layout;

// Kiểu chung cho mọi bảng trong khu quản trị
const tableConfig = {
  classNames: { header: { cell: "admin-th" }, body: { cell: "admin-td" } },
};

// Bảng và ô chọn chưa có dữ liệu thì hiện "—"
const renderEmpty = () => <span className="admin-muted">—</span>;

// Form: nhãn 13px, dấu * nằm sau nhãn
const formConfig = {
  classNames: { label: "admin-label" },
  requiredMark: (label, { required }) => (
    <>
      {label}
      {required && <span className="admin-required">*</span>}
    </>
  ),
};

const modalConfig = {
  classNames: {
    container: "admin-modal",
    header: "admin-modal__header",
    body: "admin-modal__body",
    footer: "admin-modal__footer",
  },
};

function SiderContent() {
  return (
    <>
      <div className="sider-brand">
        <span className="sider-brand__logo">PTA Shop</span>
        <span className="sider-brand__role">Quản trị</span>
      </div>
      <MenuSider />
    </>
  );
}

function AdminLayout() {
  const { pathname } = useLocation();
  // Lưu đường dẫn lúc mở, chuyển trang thì ngăn kéo tự đóng
  const [menuPath, setMenuPath] = useState("");

  return (
    <ConfigProvider
      theme={adminTheme}
      alert={adminAlert}
      table={tableConfig}
      renderEmpty={renderEmpty}
      form={formConfig}
      modal={modalConfig}
    >
      <Layout className={styles.layout}>
        <Sider className="layout-default__sider" theme="light" width={252}>
          <SiderContent />
        </Sider>
        <Drawer
          open={menuPath === pathname}
          onClose={() => setMenuPath("")}
          placement="left"
          size={252}
          closable={false}
          rootClassName="layout-default__drawer"
          styles={{ body: { padding: 0 } }}
        >
          <SiderContent />
        </Drawer>
        <Layout>
          <header className="header">
            <Button
              className="header__toggle"
              type="text"
              icon={<MenuOutlined />}
              aria-label="Mở menu"
              onClick={() => setMenuPath(pathname)}
            />
            <SearchAdmin />
            <div className="header__right">
              <Button
                className="header__icon"
                type="text"
                icon={<ExportOutlined />}
                href="/"
                target="_blank"
                rel="noreferrer"
                aria-label="Xem website"
              />
              <Notify />
              <HeaderAccount />
            </div>
          </header>
          <Content className="layout-default__content">
            <Outlet />
          </Content>
        </Layout>
      </Layout>
    </ConfigProvider>
  );
}
export default AdminLayout;
