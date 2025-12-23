import { useRef, useEffect, useState } from "react";
import Chart from "chart.js/auto";

function App() {
  const canvasRef = useRef(null);
  const chartRef = useRef(null);

  const [trafficData, setTrafficData] = useState({
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri"],
    values: [120, 180, 150, 200, 230],
  });

  useEffect(() => {
    const ctx = canvasRef.current.getContext("2d");

    const chart = new Chart(ctx, {
      type: "line",
      data: {
        labels: trafficData.labels,
        datasets: [
          {
            label: "Daily Website Visits",
            data: trafficData.values,
            borderColor: "rgba(54,162,235,1)",
            backgroundColor: "rgba(54,162,235,0.15)",
            fill: true,
            tension: 0.35,
          },
        ],
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
      },
    });

    chartRef.current = chart;
    return () => chart.destroy();
  }, [trafficData.labels, trafficData.values]);

  useEffect(() => {
    const chart = chartRef.current;
    if (!chart) return;

    chart.data.labels = trafficData.labels;
    chart.data.datasets[0].data = trafficData.values;
    chart.update();
  }, [trafficData]);

  const addDay = () => {
    setTrafficData((prev) => ({
      labels: [...prev.labels, `Day ${prev.labels.length + 1}`],
      values: [...prev.values, Math.floor(Math.random() * 250) + 50],
    }));
  };

  const randomize = () => {
    setTrafficData((prev) => ({
      ...prev,
      values: prev.values.map(() => Math.floor(Math.random() * 250) + 50),
    }));
  };

  return (
    <div style={{ maxWidth: 750, margin: "40px auto" }}>
      <div style={{ marginBottom: 16 }}>
        <button
          onClick={addDay}
          style={{ padding: "8px 14px", marginRight: 10 }}
        >
          Add Day
        </button>
        <button onClick={randomize} style={{ padding: "8px 14px" }}>
          Randomize Data
        </button>
      </div>

      <div style={{ height: 420 }}>
        <canvas ref={canvasRef} />
      </div>
    </div>
  );
}

export default App;
