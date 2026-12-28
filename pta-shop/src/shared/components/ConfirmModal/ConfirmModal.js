import { Button, Modal } from "antd";

/*
 * Popup xác nhận xóa, hủy, khóa. children là phần thêm như ô nhập lý do.
 * Hành động cần nhập form thì truyền onConfirm={form.submit}.
 */
function ConfirmModal({
  open,
  title,
  description,
  children,
  confirmText = "Xác nhận",
  confirmIcon,
  cancelText = "Hủy",
  danger = true,
  loading = false,
  extraActions,
  onConfirm,
  onCancel,
}) {
  return (
    <Modal
      open={open}
      title={title}
      onCancel={onCancel}
      destroyOnHidden
      centered
      width={560}
      footer={
        <>
          <Button onClick={onCancel} disabled={loading}>
            {cancelText}
          </Button>
          {extraActions}
          <Button type="primary" danger={danger} icon={confirmIcon} loading={loading} onClick={onConfirm}>
            {confirmText}
          </Button>
        </>
      }
    >
      {description && <p>{description}</p>}
      {children}
    </Modal>
  );
}

export default ConfirmModal;
