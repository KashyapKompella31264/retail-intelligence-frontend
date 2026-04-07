import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
} from "chart.js";

import { Line } from "react-chartjs-2";

ChartJS.register(
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend
);

export default function ChartView({ data }) {
  if (!Array.isArray(data) || data.length === 0) {
    return null;
  }

  // 🔥 Universal mapping (handles any backend structure)
  const labels = data.map(d => d.label || d._id || d.name || "Unknown");
  const values = data.map(
    d => d.value || d.totalSales || d.sold || 0
  );

  const chartData = {
    labels,
    datasets: [
      {
        label: "Sales Data",
        data: values,
        borderColor: "#38bdf8",
        backgroundColor: "#38bdf8",
        tension: 0.4
      }
    ]
  };

  const options = {
    plugins: {
      legend: {
        labels: { color: "#38bdf8" }
      }
    },
    scales: {
      x: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(255,255,255,0.05)" }
      },
      y: {
        ticks: { color: "#94a3b8" },
        grid: { color: "rgba(255,255,255,0.05)" }
      }
    }
  };

  return (
    <div
      style={{
        marginTop: "15px",
        padding: "12px",
        borderRadius: "15px",
        background: "rgba(15, 23, 42, 0.8)"
      }}
    >
      <Line data={chartData} options={options} />
    </div>
  );
}