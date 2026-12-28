import { Card } from "antd";
import "./StatCard.scss";

function StatCard({ title, icon, value = "—", note }) {
  return (
    <Card className="stat-card" styles={{ body: { padding: "18px 20px" } }}>
      <div className="stat-card__header">
        <span>{title}</span>
        <span className="stat-card__icon">{icon}</span>
      </div>
      <strong className="stat-card__value">{value}</strong>
      {note && <span className="stat-card__note">{note}</span>}
    </Card>
  );
}

export default StatCard;
