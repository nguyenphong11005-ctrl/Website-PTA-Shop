import { Badge, Button, Dropdown } from "antd";
import { BellOutlined } from "@ant-design/icons";
import "../../../shared/styles/admin/Notify.scss";

const defaultItems = [
  {
    label: "Item 1",
    key: "0",
  },
  {
    label: "Item 2",
    key: "1",
  },
  {
    label: "Item 3",
    key: "2",
  },
  {
    label: "Item 4",
    key: "3",
  },
  {
    label: "Item 5",
    key: "4",
  },
  {
    label: "Item 6",
    key: "5",
  },
  {
    label: "Item 7",
    key: "6",
  },
  {
    label: "Item 8",
    key: "7",
  },
];

// Khu cửa hàng truyền area="store" và items lấy từ API
function Notify({
  area = "system",
  title = "Notification",
  actionText = "View All",
  items = defaultItems,
}) {
  return (
    <Dropdown
      menu={{ items, className: "notify__menu" }}
      trigger={["click"]}
      popupRender={(menu) => (
        <>
          <div className={area === "store" ? "notify notify--store" : "notify"}>
            <div className="notify__header">
              <div className="notify__header--title">
                {area === "system" && <BellOutlined />} {title}
              </div>
              {items.length > 0 && <Button type="link">{actionText}</Button>}
            </div>
            <div className="notify__body">
              {items.length > 0 ? menu : <p className="notify__empty">Chưa có thông báo</p>}
            </div>
          </div>
        </>
      )}
    >
      <Badge dot={items.length > 0}>
        <Button type="text" icon={<BellOutlined />} aria-label="Thông báo"></Button>
      </Badge>
    </Dropdown>
  );
}
export default Notify;
