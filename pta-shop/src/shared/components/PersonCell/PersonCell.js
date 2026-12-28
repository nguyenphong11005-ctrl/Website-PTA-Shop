import { Avatar } from "antd";
import { getInitials } from "../../utils/format";
import "./PersonCell.scss";

// Ô khách hàng, nhân viên trong bảng. note là email hoặc số điện thoại.
function PersonCell({ name, note }) {
  return (
    <div className="person-cell">
      <Avatar className="person-cell__avatar" size={36} style={{ fontSize: 13 }}>
        {getInitials(name)}
      </Avatar>
      <div>
        <span className="person-cell__name">{name}</span>
        {note && <span className="person-cell__note">{note}</span>}
      </div>
    </div>
  );
}

export default PersonCell;
