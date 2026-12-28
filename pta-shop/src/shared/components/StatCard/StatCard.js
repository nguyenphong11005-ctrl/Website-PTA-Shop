import { Card } from "antd";
import "./StatCard.scss";

function StatCard({ title, icon, value = "—", note }) {
  return (
    <Card className="stat-card">
      <div className="stat-card__header">
        <span className="stat-card__title">{title}</span>
        {icon}
      </div>
      <strong className="stat-card__value">{value}</strong>
      {note && <span className="stat-card__note">{note}</span>}
    </Card>
  );
}

export default StatCard;
