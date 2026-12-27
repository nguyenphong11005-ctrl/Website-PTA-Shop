import { Menu } from "antd";
import { Link } from "react-router";
import { BellOutlined } from "@ant-design/icons";

function MenuSider() {
  const items = [
    {
      label: "Menu 1",
      icon: <BellOutlined />,
      key: "1",
      children: [
        {
          label: <Link to="/admin">Dashboard</Link>,
          key: "dashboard",
        },
      ],
    },
    {
      label: "Menu 2",
      icon: <BellOutlined />,
      key: "2",
      children: [
        {
          label: "Menu 2-2",
          key: "2.2",
        },
      ],
    },
  ];
  return (
    <Menu
      mode="inline"
      items={items}
      defaultSelectedKeys={["dashboard"]}
      defaultOpenKeys={["dashboard"]}
      
    />
  );
}
export default MenuSider;
