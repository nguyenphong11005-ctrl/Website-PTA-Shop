import "./EmptyState.scss";

// Danh sách chưa có dữ liệu nào. action là nút tạo mới, thiếu quyền Thêm thì không truyền.
function EmptyState({ icon, title, description, action }) {
  return (
    <div className="empty-state">
      {icon && <div className="empty-state__icon">{icon}</div>}
      <h2 className="empty-state__title">{title}</h2>
      {description && <p className="empty-state__description">{description}</p>}
      {action}
    </div>
  );
}

export default EmptyState;
