import styles from "../OrderStatusTag/OrderStatusTag.module.scss";

// tone: success, warning, error, info, neutral. Dùng chung màu với OrderStatusTag.
// Ví dụ: <StatusTag {...STOCK_STATUS.LOW} />
function StatusTag({ label, tone = "neutral" }) {
  return <span className={`${styles.tag} ${styles[tone]}`}>{label}</span>;
}

export default StatusTag;
