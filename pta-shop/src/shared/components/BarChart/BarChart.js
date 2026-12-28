import { Empty } from "antd";
import "./BarChart.scss";

const TICK_COUNT = 5;

// Làm tròn lên số đẹp để chia vạch: 22.700.000 thành 25.000.000
const getAxisMax = (maxValue) => {
  const step = maxValue / TICK_COUNT;
  const unit = 10 ** Math.floor(Math.log10(step));
  const niceStep = [1, 2, 2.5, 5, 10].find((ratio) => ratio * unit >= step) * unit;
  return niceStep * TICK_COUNT;
};

// Biểu đồ cột đứng. data: [{ label: "17/12", value: 7700000 }]
function BarChart({ data = [], formatValue = String, emptyText = "Chưa có biểu đồ" }) {
  const maxValue = Math.max(0, ...data.map((item) => item.value));

  if (maxValue === 0) {
    return (
      <div className="bar-chart bar-chart--empty">
        <Empty description={emptyText} />
      </div>
    );
  }

  const axisMax = getAxisMax(maxValue);
  const ticks = Array.from({ length: TICK_COUNT + 1 }, (_, index) =>
    Math.round((axisMax * (TICK_COUNT - index)) / TICK_COUNT)
  );

  return (
    <div className="bar-chart">
      <div className="bar-chart__axis" aria-hidden="true">
        {ticks.map((tick) => (
          <span key={tick} className="bar-chart__tick">
            {formatValue(tick)}
          </span>
        ))}
      </div>
      <ul className="bar-chart__bars">
        {data.map((item) => (
          <li
            key={item.label}
            className="bar-chart__item"
            title={`${item.label}: ${formatValue(item.value)}`}
          >
            <div className="bar-chart__track">
              <div
                className="bar-chart__bar"
                style={{ height: `${(item.value / axisMax) * 100}%` }}
              >
                {item.value === maxValue && (
                  <span className="bar-chart__value">{formatValue(item.value)}</span>
                )}
              </div>
            </div>
            <span className="bar-chart__label">{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BarChart;
