import { DownOutlined } from "@ant-design/icons";
import { Avatar } from "antd";
import { Link } from "react-router";
import { ROLE_LABELS } from "../../../shared/const/roles";
import usePermission from "../../../shared/hooks/usePermission";
import { getInitials } from "../../../shared/utils/format";

// Chưa có đăng nhập nên tên để "Tài khoản"
const NAME = "Tài khoản";

function HeaderAccount() {
  const { role } = usePermission();

  return (
    <Link to="/admin/profile" className="header__account">
      <Avatar className="header__avatar" size={36}>
        {getInitials(NAME)}
      </Avatar>
      <span className="header__account-text">
        <span className="admin-strong">{NAME}</span>
        <span className="admin-muted admin-xs">{ROLE_LABELS[role]}</span>
      </span>
      <DownOutlined />
    </Link>
  );
}

export default HeaderAccount;
