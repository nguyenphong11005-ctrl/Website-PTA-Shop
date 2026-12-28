import { Button } from "antd";
import "./RowActions.scss";

// Nút thao tác ở cuối dòng bảng. actions: [{ key, label, icon, danger, onClick, href }]
function RowActions({ actions }) {
  return (
    <div className="row-actions">
      {actions.map(({ key, label, ...props }) => (
        <Button key={key} className="row-actions__button" type="text" title={label} aria-label={label} {...props} />
      ))}
    </div>
  );
}

export default RowActions;
