import { InfoCircleOutlined } from "@ant-design/icons";
import { Button } from "antd";
import ConfirmModal from "../../../shared/components/ConfirmModal/ConfirmModal";

function DeleteProductModal({ open, onClose }) {
  return (
    <ConfirmModal
      open={open}
      title="Xóa sản phẩm —?"
      description="Sản phẩm sẽ biến mất khỏi website và danh sách này. Đơn hàng cũ vẫn giữ nguyên thông tin."
      confirmText="Xóa sản phẩm"
      extraActions={<Button>Ngừng bán</Button>}
      onConfirm={onClose}
      onCancel={onClose}
    >
      <div className="admin-note">
        <InfoCircleOutlined />
        <span>Nếu chỉ tạm ngừng bán, hãy chuyển sang trạng thái Ngừng bán.</span>
      </div>
    </ConfirmModal>
  );
}

export default DeleteProductModal;
