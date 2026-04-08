import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Legend,
  Filler
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Legend, Filler);

export default function ChartView({ data }) {
  if (!Array.isArray(data) || data.length === 0) return null;

  const labels = data.map(d => d.label || d._id || d.name || "Unknown");
  const values = data.map(d => d.value || d.totalSales || d.sold || 0);

  const chartData = {
    labels,
    datasets: [
      {
        label: "Performance",
        data: values,
        borderColor: "#38bdf8",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 200);
          gradient.addColorStop(0, "rgba(56, 189, 248, 0.4)");
          gradient.addColorStop(1, "rgba(56, 189, 248, 0)");
          return gradient;
        },
        fill: true,
        tension: 0.4,
        pointRadius: 4,
        pointBackgroundColor: "#38bdf8",
      }
    ]
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false } // Hidden for a cleaner look
    },
    scales: {
      x: {
        ticks: { color: "#64748b", font: { size: 10 } },
        grid: { display: false }
      },
      y: {
        ticks: { color: "#64748b", font: { size: 10 } },
        grid: { color: "rgba(255,255,255,0.03)" }
      }
    }
  };

  return (
    <div style={{
      marginTop: "20px",
      padding: "16px",
      borderRadius: "16px",
      background: "rgba(15, 23, 42, 0.5)",
      border: "1px solid rgba(255, 255, 255, 0.05)",
      height: "180px"
    }}>
      <Line data={chartData} options={options} />
    </div>
  );
}