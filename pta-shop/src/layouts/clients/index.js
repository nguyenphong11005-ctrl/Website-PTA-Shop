import { Link, Outlet, NavLink } from "react-router";
import styles from "./index.module.scss";

function ClientLayout() {
  const getNavClass = ({ isActive }) => (isActive ? styles.active : undefined);
  return (
    <>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          PTA Shop
        </Link>
        <ul>
          <li>
            <NavLink to="/aout" className={getNavClass}>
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
      <main>
        <Outlet />
      </main>
      <footer className={styles.footer}>PTA Shop - Thời trang nữ</footer>
    </>
  );
}
export default ClientLayout;
