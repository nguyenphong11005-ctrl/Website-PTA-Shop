import { PrinterOutlined } from "@ant-design/icons";
import { Button, Drawer, Timeline } from "antd";
import usePermission from "../../../shared/hooks/usePermission";
import "./ShipmentDrawer.scss";

const fields = ["Đơn hàng", "Người nhận", "Đơn vị", "Thu hộ COD", "Trạng thái"];

const steps = ["Đang giao tới người nhận", "Rời kho trung chuyển", "Đã lấy hàng", "Đã tạo vận đơn"];

const journey = steps.map((step) => ({
  key: step,
  color: "gray",
  content: (
    <>
      <div className="admin-strong">{step}</div>
      <div className="admin-muted admin-xs">—</div>
    </>
  ),
}));

function ShipmentDrawer({ open, onClose }) {
  const { can } = usePermission();

  return (
    <Drawer
      open={open}
      title="Vận đơn —"
      size={520}
      closable={{ placement: "end" }}
      onClose={onClose}
      styles={{ header: { padding: "16px 20px" }, body: { padding: 20 }, footer: { padding: 20 } }}
      footer={
        <div className="admin-shipment-drawer__footer">
          <Button block icon={<PrinterOutlined />}>
            In nhãn
          </Button>
          {can("shipment.update") && (
            <Button type="primary" block>
              Cập nhật trạng thái
            </Button>
          )}
        </div>
      }
    >
      <div className="admin-kv">
        {fields.map((label) => (
          <div key={label}>
            <span className="admin-muted">{label}</span>
            <span>—</span>
          </div>
        ))}
      </div>
      <h2 className="admin-subheading">Hành trình</h2>
      <Timeline items={journey} />
    </Drawer>
  );
}

export default ShipmentDrawer;
