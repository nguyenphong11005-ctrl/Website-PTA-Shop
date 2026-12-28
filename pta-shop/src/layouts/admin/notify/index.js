import { Badge, Button, Dropdown } from "antd";
import { BellOutlined } from "@ant-design/icons";
import "../../../shared/styles/admin/Notify.scss";

function Notify() {
  const items = [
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

  return (
    <Dropdown
      menu={{ items, className: "notify__menu" }}
      trigger={["click"]}
      popupRender={(menu) => (
        <>
          <div className="notify">
            <div className="notify__header">
              <div className="notify__header--title">
                <BellOutlined /> Notification
              </div>
              <Button type="link">View All</Button>
            </div>
            <div className="notify__body">{menu}</div>
          </div>
        </>
      )}
    >
      <Badge dot={true}>
        <Button type="text" icon={<BellOutlined />}></Button>
      </Badge>
    </Dropdown>
  );
}
export default Notify;
