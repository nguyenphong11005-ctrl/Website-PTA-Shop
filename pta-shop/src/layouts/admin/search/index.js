import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import { useState } from "react";

function SearchAdmin(props) {
  const { onSearch } = props;
  const [keyword, setKeyword] = useState("");

  const handleChange = (e) => {
    const value = e.target.value;
    setKeyword(value);
    if (onSearch) {
      onSearch(value);
    }
  };
  return(
    <>
      <Input
      size="large"
      allowClear
      value={keyword}
      onChange={handleChange}
      placeholder="Tìm mã đơn, sản phẩm, khách hàng"
      prefix={<SearchOutlined style={{ color: "#8c8c8c", marginRight: 4 }} />}
      style={{
        borderRadius: 999,
        paddingLeft: 16,
        paddingRight: 16,
        width: 360,
      }}
    />
    </>
  )
}
export default SearchAdmin;