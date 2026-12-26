export const ORDER_STATUS = {
  PENDING_PAYMENT: "Chờ thanh toán",
  PENDING_CONFIRM: "Chờ xác nhận",
  CONFIRMED: "Đã xác nhận",
  PREPARING: "Đang chuẩn bị",
  PACKED: "Đã đóng gói",
  SHIPPING: "Đang giao",
  COMPLETED: "Hoàn thành",
  EXPIRED: "Hết hạn",
  CANCELLED: "Đã hủy",
  RETURNED: "Hoàn hàng",
};

// Khách tự hủy được khi đơn chưa giao cho hãng
export const CUSTOMER_CANCELLABLE = [
  "PENDING_PAYMENT",
  "PENDING_CONFIRM",
  "CONFIRMED",
  "PREPARING",
  "PACKED",
];
