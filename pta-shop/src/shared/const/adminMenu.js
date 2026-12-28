import { Menu } from "antd";
import { Link } from "react-router";
import { AppstoreOutlined, SettingOutlined, TeamOutlined } from "@ant-design/icons";


function MenuSider() {
  const superAdminItems = [
    {
      label: "Dashboard",
      icon: <AppstoreOutlined />,
      key: "/super-admin",
      children: [
        {
          label: <Link to="/super-admin/dashboard">Tổng quan hệ thống</Link>,
          key: "dashboard",
        },
        {
          label: <Link to="/super-admin/revenue">Báo cáo doanh thu</Link>,
          key: "revenue",
        },
      ],
    },
    {
      label: "Tài khoản và quyền",
      icon: <TeamOutlined />,
      children: [
        {
          label: <Link to="/super-admin/account">Tài khoản quản trị</Link>,
          key: "/super-admin/account"
        },
        {
          label: <Link to="/super-admin/role">Vai trò & quyền</Link>,
          key: "/super-admin/role"
        },
      ],
    },

    {
      label: "Cấu hình hệ thống",
      icon: <SettingOutlined />,
      children: [
        {
          label: <Link to="/super-admin/info">Thông tin & Hotline</Link>,
          key: "/super-admin/info"
        },
        {
          label: <Link to="/super-admin/payment">Ngân hàng & Thanh toán</Link>,
          key: "/super-admin/payment"
        },
        {
          label: <Link to="/super-admin/delivery">Vận chuyển</Link>,
          key: "/super-admin/delivery"
        },
        {
          label: <Link to="/super-admin/security">Bảo mật</Link>,
          key: "/super-admin/security"
        },
      ],
    },
  ];


  const isSuperAdmin = true;
  
  return (
    <Menu
      mode="inline"
      items={isSuperAdmin ? superAdminItems : undefined}
      defaultSelectedKeys={["dashboard"]}
      defaultOpenKeys={["dashboard"]}
    />
  );
}
export default MenuSider;
