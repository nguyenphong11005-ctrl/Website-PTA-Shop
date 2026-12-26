import { Link } from "react-router";

function NotFound() {
  return (
    <section className="page">
      <h1>Không tìm thấy trang</h1>
      <Link to="/">Về trang chủ</Link>
    </section>
  );
}
export default NotFound;
