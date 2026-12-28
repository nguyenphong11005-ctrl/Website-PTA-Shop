import { ConfigProvider, Select } from "antd";
import colors from "../../styles/theme.module.scss";

// Chữ "Mọi ..." trên thanh lọc đậm như giá trị đã chọn, không mờ như ô nhập
const theme = { components: { Select: { colorTextPlaceholder: colors.text } } };

function FilterSelect({ width, label, ...props }) {
  return (
    <ConfigProvider theme={theme}>
      <Select className="admin-sel" style={{ width }} placeholder={label} aria-label={label} {...props} />
    </ConfigProvider>
  );
}

export default FilterSelect;
