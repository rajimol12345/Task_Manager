import React, { useEffect, useState } from "react";
import { loadTasks, saveTasks } from "../services/taskService";
import "./AllTasks.css";

const AllTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [view, setView] = useState("list");

  useEffect(() => {
    const fetchAll = async () => {
      const merged = await loadTasks();

      // Auto Gantt dates
      const autoDated = merged.map((t, index) => ({
        ...t,
        startDay: index * 3,
        endDay: index * 3 + 5
      }));

      setTasks(autoDated);
      saveTasks(autoDated);
    };

    fetchAll();
  }, []);

  // Gantt max day
  const maxDay = Math.max(...tasks.map((t) => t.endDay), 10);

  return (
    <div className="alltasks-container">

      {/* VIEW TABS */}
      <div className="top-tabs">
        <span className={view === "list" ? "active-tab" : ""} onClick={() => setView("list")}>List</span>
        <span className={view === "kanban" ? "active-tab" : ""} onClick={() => setView("kanban")}>Kanban</span>
        <span className={view === "gantt" ? "active-tab" : ""} onClick={() => setView("gantt")}>Gantt</span>
      </div>

      {/* LIST VIEW */}
      {view === "list" && (
        <div className="list-view">
          {tasks.map((task) => (
            <div className="task-row" key={task.id}>
              <span className="task-title">{task.title}</span>
              <span className={`task-status ${task.status}`}>{task.status.toUpperCase()}</span>
            </div>
          ))}
        </div>
      )}

      {/* KANBAN VIEW */}
      {view === "kanban" && (
        <div className="kanban-view">
          <div className="kanban-column">
            <h3>To Do</h3>
            {tasks.filter(t => t.status === "todo").map(t => (
              <div className="kanban-card" key={t.id}>{t.title}</div>
            ))}
          </div>

          <div className="kanban-column">
            <h3>In Progress</h3>
            {tasks.filter(t => t.status === "inprogress").map(t => (
              <div className="kanban-card" key={t.id}>{t.title}</div>
            ))}
          </div>

          <div className="kanban-column">
            <h3>Completed</h3>
            {tasks.filter(t => t.status === "completed").map(t => (
              <div className="kanban-card completed" key={t.id}>{t.title}</div>
            ))}
          </div>
        </div>
      )}

      {/* GANTT VIEW */}
      {view === "gantt" && (
        <div className="gantt-view">
          <h3>📊 Gantt Chart</h3>

          <div className="gantt-header">
            <span>Day 0</span>
            <span>Day {maxDay}</span>
          </div>

          <div className="gantt-chart">
            {tasks.map((task) => {
              const left = (task.startDay / maxDay) * 100;
              const width = ((task.endDay - task.startDay) / maxDay) * 100;

              return (
                <div className="gantt-row" key={task.id}>
                  <div className="gantt-label">{task.title}</div>

                  <div className="gantt-bar-container">
                    <div
                      className="gantt-bar"
                      style={{ left: `${left}%`, width: `${width}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

    </div>
  );
};

export default AllTasks;
