import React, { useEffect, useRef } from "react";
import Gantt from "frappe-gantt";
import "./GanttChart.css";

const GanttChart = ({ tasks }) => {
  const ganttRef = useRef(null);

  useEffect(() => {
    if (!ganttRef.current) return;

    const formattedTasks = tasks.map((task) => ({
      id: task.id,
      name: task.title,
      start: task.start || "2025-01-01",
      end: task.end || "2025-01-05",
      progress: task.progress || 50,
      dependencies: task.dependencies || "",
    }));

    new Gantt(ganttRef.current, formattedTasks, {
      view_mode: "Day",
      language: "en",
    });
  }, [tasks]);

  return <div className="gantt-wrapper" ref={ganttRef}></div>;
};

export default GanttChart;
