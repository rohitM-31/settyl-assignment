
import React, { useContext } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

const COLORS = ["blue", "green", "yellow", "indigo", "black"];

const Charts = () => {
  const { expenses, categories } = useContext(ExpenseContext);

  const today = new Date();
  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const monthlyExpenses = expenses.filter(
    (exp) => new Date(exp.date) >= startOfMonth
  );

  const pieData = categories.map((cat) => {
    const total = monthlyExpenses
      .filter((exp) => exp.category === cat)
      .reduce((sum, exp) => sum + exp.amount, 0);
    return { name: cat, value: total };
  });

  return (
    <div className="d-flex flex-column align-items-center">
      <h3 className="mb-3">Monthly Spending by Category</h3>
      <PieChart width={400} height={300}>
        <Pie
          data={pieData}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          {pieData.map((entry, index) => (
            <Cell
              key={`cell-${index}`}
              fill={COLORS[index % COLORS.length]}
            />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
};

export default Charts;
