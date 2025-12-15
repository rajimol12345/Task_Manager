import React from "react";
import "./Reports.css";

// Recharts
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

// XLSX & jsPDF for exports
import * as XLSX from "xlsx";
import { jsPDF } from "jspdf"; // Correct import for jsPDF v2+
import "jspdf-autotable"; // AutoTable plugin

// BAR CHART DATA
const weeklyData = [
  { week: "Mon", tasks: 5 },
  { week: "Tue", tasks: 8 },
  { week: "Wed", tasks: 6 },
  { week: "Thu", tasks: 7 },
  { week: "Fri", tasks: 10 },
  { week: "Sat", tasks: 4 },
  { week: "Sun", tasks: 3 },
];

// PIE CHART DATA
const taskDistribution = [
  { name: "To Do", value: 10 },
  { name: "In Progress", value: 7 },
  { name: "Completed", value: 18 },
];

// COLORS for Pie
const COLORS = ["#ff9800", "#3f51b5", "#4caf50"];

// SUMMARY DATA
const summaryData = {
  totalTasks: 35,
  completed: 18,
  pending: 12,
  productivity: "82%",
};

const Reports = () => {
  // Export Excel
  const exportExcel = () => {
    const worksheet = XLSX.utils.json_to_sheet(weeklyData);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Weekly Tasks");
    XLSX.writeFile(workbook, "tasks_report.xlsx");
  };

  // Export PDF
  const exportPDF = () => {
    const doc = new jsPDF();
    doc.text("Tasks Report", 14, 20);

    doc.autoTable({
      startY: 30,
      head: [["Week", "Tasks Completed"]],
      body: weeklyData.map((d) => [d.week, d.tasks]),
    });

    doc.save("tasks_report.pdf");
  };

  return (
    <div className="reports-container">
      <h2>✔ Reports / Analytics</h2>

      {/* EXPORT BUTTONS */}
      <div className="export-buttons">
        <button className="export-btn" onClick={exportExcel}>
          Export Excel
        </button>
        <button className="export-btn" onClick={exportPDF}>
          Export PDF
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="summary-cards">
        <div className="summary-card">
          <h3>Total Tasks</h3>
          <p>{summaryData.totalTasks}</p>
        </div>
        <div className="summary-card">
          <h3>Completed</h3>
          <p>{summaryData.completed}</p>
        </div>
        <div className="summary-card">
          <h3>Pending</h3>
          <p>{summaryData.pending}</p>
        </div>
        <div className="summary-card">
          <h3>Productivity</h3>
          <p>{summaryData.productivity}</p>
        </div>
      </div>

      {/* CHARTS SECTION */}
      <div className="charts-section">
        {/* BAR CHART */}
        <div className="chart-box">
          <h3>Tasks Completed Per Day</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={weeklyData}>
              <XAxis dataKey="week" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="tasks" fill="#4a90e2" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* PIE CHART */}
        <div className="chart-box">
          <h3>Task Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={taskDistribution}
                cx="50%"
                cy="50%"
                outerRadius={100}
                dataKey="value"
                label
              >
                {taskDistribution.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Reports;
