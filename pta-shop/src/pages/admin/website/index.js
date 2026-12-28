import { PlusOutlined } from "@ant-design/icons";
import { Button, Tabs } from "antd";
import { useState } from "react";
import PageHeader from "../../../shared/components/PageHeader/PageHeader";
import usePermission from "../../../shared/hooks/usePermission";
import BannerTab from "./BannerTab";
import FooterTab from "./FooterTab";
import "./index.scss";

const tabs = [
  { key: "banner", label: "Banner trang chủ" },
  { key: "footer", label: "Chân trang & menu" },
];

function Website() {
  const { can } = usePermission();
  const [activeTab, setActiveTab] = useState("banner");

  const action =
    activeTab === "banner"
      ? can("banner.create") && (
          <Button type="primary" icon={<PlusOutlined />}>
            Thêm banner
          </Button>
        )
      : can("banner.update") && <Button type="primary">Lưu thay đổi</Button>;

  return (
    <div className="admin-website">
      <PageHeader title="Banner & chân trang" description="Nội dung hiển thị trên website khách hàng." actions={action} />

      <div className="admin-website__tabs">
        <Tabs
          activeKey={activeTab}
          onChange={setActiveTab}
          items={tabs}
          styles={{ header: { margin: 0, paddingInline: 20 } }}
        />
      </div>

      {activeTab === "banner" ? <BannerTab /> : <FooterTab />}
    </div>
  );
}

export default Website;
