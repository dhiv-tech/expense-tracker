import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

function ExpenseChart({ expenses }) {
  const categories = {};

  expenses.forEach((e) => {
    if (e.amount < 0) {
      categories[e.category] =
        (categories[e.category] || 0) + Math.abs(e.amount);
    }
  });

  const data = {
    labels: Object.keys(categories),
    datasets: [
      {
        data: Object.values(categories)
      }
    ]
  };

 return (
  <div className="chart-container">
    <Pie data={data} />
  </div>
);
}

export default ExpenseChart;
