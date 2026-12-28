import { BellOutlined } from "@ant-design/icons";
import { Button, Popover } from "antd";
import "../../../shared/styles/admin/Notify.scss";

function Notify() {
  const content = (
    <div className="notify">
      <div className="notify__header">
        <h2 className="notify__title">Thông báo</h2>
        <button type="button" className="admin-link">
          Đánh dấu đã đọc
        </button>
      </div>
      <p className="notify__empty">Chưa có thông báo</p>
      <div className="notify__footer">
        <button type="button" className="admin-link">
          Xem tất cả
        </button>
      </div>
    </div>
  );

  return (
    <Popover
      content={content}
      trigger="click"
      placement="bottomRight"
      arrow={false}
      styles={{ container: { padding: 0 } }}
    >
      <Button className="header__icon" type="text" icon={<BellOutlined />} aria-label="Thông báo" />
    </Popover>
  );
}
export default Notify;
