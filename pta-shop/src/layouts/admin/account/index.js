import { DownOutlined, UserOutlined } from "@ant-design/icons";
import { Avatar, Dropdown } from "antd";
import { Link } from "react-router";
import { ROLE_LABELS } from "../../../shared/const/roles";
import usePermission from "../../../shared/hooks/usePermission";

const items = [
  { key: "profile", label: <Link to="/manager/profile">Hồ sơ cá nhân</Link> },
  // Bật khi có chức năng đăng nhập
  { key: "logout", label: "Đăng xuất", disabled: true },
];

// name lấy từ tài khoản đăng nhập khi có API
function HeaderAccount({ name = "Tài khoản" }) {
  const { role } = usePermission();

  return (
    <Dropdown menu={{ items }} trigger={["click"]} placement="bottomRight">
      <button type="button" className="header-account">
        <Avatar className="header-account__avatar" size={36} icon={<UserOutlined />} />
        <span className="header-account__info">
          <span className="header-account__name">{name}</span>
          <span className="header-account__role">{ROLE_LABELS[role]}</span>
        </span>
        <DownOutlined />
      </button>
    </Dropdown>
  );
}

export default HeaderAccount;
