import { SearchOutlined } from "@ant-design/icons";
import { Input } from "antd";
import { useState } from "react";

function SearchAdmin(props) {
  // isRounded: ô bo tròn của Superadmin; khu cửa hàng truyền false
  const { onSearch, isRounded = true } = props;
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
      size={isRounded ? "large" : "medium"}
      allowClear
      value={keyword}
      onChange={handleChange}
      placeholder="Tìm mã đơn, sản phẩm, khách hàng"
      prefix={<SearchOutlined style={{ color: "#8c8c8c", marginRight: 4 }} />}
      style={
        isRounded
          ? {
              borderRadius: 999,
              paddingLeft: 16,
              paddingRight: 16,
              width: 360,
            }
          : { width: "100%" }
      }
    />
    </>
  )
}
export default SearchAdmin;