import { Menu } from "antd";
import { Link } from "react-router";
import { AppstoreOutlined, SettingOutlined, TeamOutlined } from "@ant-design/icons";


function MenuSider() {
  const superAdminItems = [
    {
      label: "Dashboard",
      icon: <AppstoreOutlined />,
      key: "/admin",
      children: [
        {
          label: <Link to="/admin/dashboard">Tổng quan hệ thống</Link>,
          key: "dashboard",
        },
        {
          label: <Link to="/admin/revenue">Báo cáo doanh thu</Link>,
          key: "revenue",
        },
      ],
    },
    {
      label: "Tài khoản và quyền",
      icon: <TeamOutlined />,
      children: [
        {
          label: <Link to="/admin/account">Tài khoản quản trị</Link>,
          key: "/admin/account"
        },
        {
          label: <Link to="/admin/role">Vai trò & quyền</Link>,
          key: "/admin/role"
        },
      ],
    },

    {
      label: "Cấu hình hệ thống",
      icon: <SettingOutlined />,
      children: [
        {
          label: <Link to="/admin/info">Thông tin & Hotline</Link>,
          key: "/admin/info"
        },
        {
          label: <Link to="/admin/payment">Ngân hàng & Thanh toán</Link>,
          key: "/admin/payment"
        },
        {
          label: <Link to="/admin/delivery">Vận chuyển</Link>,
          key: "/admin/delivery"
        },
        {
          label: <Link to="/admin/security">Bảo mật</Link>,
          key: "/admin/security"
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
