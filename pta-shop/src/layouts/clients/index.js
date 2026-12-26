import { ConfigProvider } from "antd";
import { Link, Outlet, NavLink } from "react-router";
import { clientAlert, clientTheme } from "../../shared/styles/theme";
import styles from "./index.module.scss";

function ClientLayout() {
  const getNavClass = ({ isActive }) => (isActive ? styles.active : undefined);
  return (
    <ConfigProvider theme={clientTheme} alert={clientAlert}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          PTA Shop
        </Link>
        <ul>
          <li>
            <NavLink to="/about" className={getNavClass}>
            About
          </NavLink>
          </li>
        </ul>
        <nav className={styles.nav}>
          <NavLink to="/gio-hang" className={getNavClass}>
            Giỏ hàng
          </NavLink>
          <NavLink to="/tai-khoan" className={getNavClass}>
            Tài khoản
          </NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>PTA Shop - Thời trang nữ</footer>
    </ConfigProvider>
  );
}
export default ClientLayout;
