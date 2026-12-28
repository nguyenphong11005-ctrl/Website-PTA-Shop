import { CheckOutlined, PictureOutlined, SearchOutlined, SendOutlined } from "@ant-design/icons";
import { Avatar, Button, Input, Tabs } from "antd";
import { useState } from "react";
import { useNavigate } from "react-router";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";
import "./index.scss";

const tabs = [
  {
    key: "unanswered",
    label: (
      <>
        Chưa trả lời<span className="admin-chat__count">—</span>
      </>
    ),
  },
  { key: "all", label: "Tất cả" },
  { key: "mine", label: "Của tôi" },
];

const quickReplies = ["Đang kiểm tra đơn", "Hướng dẫn chọn size", "Chính sách đổi trả"];

function Chat() {
  const { can } = usePermission();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("unanswered");

  return (
    <div className="admin-chat">
      <PageHeader title="Chat hỗ trợ" description="— cuộc trò chuyện chưa trả lời" />

      <div className="admin-chat__card">
        <div className="admin-chat__column">
          <div className="admin-chat__search">
            <Input prefix={<SearchOutlined />} placeholder="Tìm khách hàng" aria-label="Tìm khách hàng" />
          </div>
          <Tabs
            activeKey={activeTab}
            onChange={setActiveTab}
            items={tabs}
            styles={{ header: { margin: 0, paddingInline: 10 } }}
          />
          <div className="admin-chat__list admin-muted">—</div>
        </div>

        <div className="admin-chat__column">
          <div className="admin-chat__header">
            <div className="admin-chat__person">
              <Avatar className="admin-person-avatar" size={36}>
                —
              </Avatar>
              <div>
                <div className="admin-strong">—</div>
                <div className="admin-muted admin-xs">Phụ trách: —</div>
              </div>
            </div>
            {can("chat.create") && (
              <div className="admin-chat__buttons">
                <Button size="small">Chuyển người khác</Button>
                <Button size="small" icon={<CheckOutlined />}>
                  Đã xong
                </Button>
              </div>
            )}
          </div>
          <div className="admin-chat__messages admin-muted">—</div>
          {can("chat.create") && (
            <div className="admin-chat__reply">
              <div className="admin-chat__quick">
                {quickReplies.map((text) => (
                  <Button key={text} className="admin-chat__chip" type="text" size="small" shape="round">
                    {text}
                  </Button>
                ))}
              </div>
              <div className="admin-chat__composer">
                <Button type="text" icon={<PictureOutlined />} title="Gửi ảnh" aria-label="Gửi ảnh" />
                <Input className="admin-chat__input" placeholder="Nhập tin nhắn" aria-label="Nhập tin nhắn" />
                <Button type="primary" icon={<SendOutlined />}>
                  Gửi
                </Button>
              </div>
            </div>
          )}
        </div>

        <div className="admin-chat__column admin-chat__info">
          <h2>Khách hàng</h2>
          <div className="admin-kv admin-chat__facts">
            <div>
              <span className="admin-muted">Điện thoại</span>
              <span>—</span>
            </div>
            <div>
              <span className="admin-muted">Đơn trong tháng</span>
              <span>—</span>
            </div>
          </div>
          <h2>Đơn đang nhắc tới</h2>
          <div className="admin-chat__order">
            <div className="admin-strong">—</div>
            <div>—</div>
            <div className="admin-xs">—</div>
            <Button block size="small" onClick={() => navigate("/admin/orders")}>
              Mở đơn hàng
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Chat;
