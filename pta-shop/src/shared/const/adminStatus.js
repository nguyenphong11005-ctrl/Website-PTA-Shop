// Tên và màu trạng thái ở trang quản trị, trừ đơn hàng (dùng OrderStatusTag).
// Ví dụ: <StatusTag {...STOCK_STATUS.LOW} />
export const SHIPMENT_STATUS = {
  PENDING: { label: "Chờ lấy hàng", tone: "warning" },
  SHIPPING: { label: "Đang giao", tone: "info" },
  FAILED: { label: "Giao thất bại", tone: "error" },
  DELIVERED: { label: "Giao thành công", tone: "success" },
};

export const RETURN_STATUS = {
  PENDING: { label: "Chờ duyệt", tone: "warning" },
  RECEIVING: { label: "Chờ nhận hàng", tone: "info" },
  REFUNDED: { label: "Đã hoàn tiền", tone: "success" },
  REJECTED: { label: "Từ chối", tone: "error" },
};

export const TRANSACTION_STATUS = {
  MATCHED: { label: "Đã khớp", tone: "success" },
  NEEDS_CHECK: { label: "Cần đối soát", tone: "warning" },
};

export const PRODUCT_STATUS = {
  SELLING: { label: "Đang bán", tone: "success" },
  OUT_OF_STOCK: { label: "Hết hàng", tone: "error" },
  DRAFT: { label: "Bản nháp", tone: "neutral" },
  STOPPED: { label: "Ngừng bán", tone: "neutral" },
};

export const STOCK_STATUS = {
  ENOUGH: { label: "Đủ hàng", tone: "success" },
  LOW: { label: "Sắp hết", tone: "warning" },
  OUT: { label: "Hết hàng", tone: "error" },
};

export const RECEIPT_STATUS = {
  PENDING: { label: "Chờ duyệt", tone: "warning" },
  APPROVED: { label: "Đã duyệt", tone: "success" },
  REJECTED: { label: "Từ chối", tone: "error" },
};

export const PROMOTION_STATUS = {
  RUNNING: { label: "Đang chạy", tone: "success" },
  UPCOMING: { label: "Sắp chạy", tone: "info" },
  ENDED: { label: "Đã kết thúc", tone: "neutral" },
};

export const ACCOUNT_STATUS = {
  ACTIVE: { label: "Đang hoạt động", tone: "success" },
  PENDING: { label: "Chờ kích hoạt", tone: "warning" },
  LOCKED: { label: "Đã khóa", tone: "error" },
};

export const REVIEW_STATUS = {
  PENDING: { label: "Chờ duyệt", tone: "warning" },
  VISIBLE: { label: "Đang hiện", tone: "success" },
  HIDDEN: { label: "Đã ẩn", tone: "neutral" },
};

export const CONTENT_STATUS = {
  VISIBLE: { label: "Đang hiện", tone: "success" },
  DRAFT: { label: "Bản nháp", tone: "neutral" },
};
