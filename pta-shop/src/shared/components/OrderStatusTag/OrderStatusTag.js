import { ORDER_STATUS } from "../../const/orderStatus";
import styles from "./OrderStatusTag.module.scss";

const STATUS_TONE = {
  PENDING_PAYMENT: "warning",
  PENDING_CONFIRM: "warning",
  CONFIRMED: "info",
  PREPARING: "info",
  PACKED: "info",
  SHIPPING: "info",
  COMPLETED: "success",
  RETURN_REQUESTED: "warning",
  RETURNED: "neutral",
  EXPIRED: "neutral",
  CANCELLED: "error",
};

// Ví dụ: <OrderStatusTag status="SHIPPING" />
function OrderStatusTag({ status }) {
  const tone = STATUS_TONE[status] ?? "neutral";

  return (
    <span className={`${styles.tag} ${styles[tone]}`}>
      {ORDER_STATUS[status] ?? status}
    </span>
  );
}

export default OrderStatusTag;
