import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";

function SearchAdmin() {
  return (
    <Input
      className="header__search"
      prefix={<SearchOutlined />}
      placeholder="Tìm mã đơn, sản phẩm, khách hàng"
      aria-label="Tìm nhanh"
    />
  );
}
export default SearchAdmin;
