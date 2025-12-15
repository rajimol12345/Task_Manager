import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import "./Dashboard.css";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");

  // Edit state
  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");

  // FIX: removed unused setActivities
  const [activities] = useState([
    { id: 1, activity: "User John completed a task", time: "2 hours ago" },
    { id: 2, activity: "Task 'Design Homepage' added", time: "5 hours ago" },
    { id: 3, activity: "Task 'Fix Bug #42' status changed", time: "1 day ago" },
  ]);

  // Load tasks from BOTH localStorage + db.json (merged)
  useEffect(() => {
    const loadTasks = async () => {
      let localTasks = [];
      let remoteTasks = [];

      // Read from localStorage
      const localData = localStorage.getItem("tasks");
      if (localData) {
        try {
          localTasks = JSON.parse(localData);
        } catch (err) {
          console.error("Local storage parse error:", err);
        }
      }

      // Read from db.json
      try {
        const res = await axios.get("/db.json");
        remoteTasks = res.data.tasks || [];
      } catch (err) {
        console.error("db.json not found, using fallback sample.");

        remoteTasks = [
          {
            id: 1,
            title: "Sample Task",
            description: "This is a sample default task.",
            status: "todo",
          },
        ];
      }

      // Merge tasks (avoid duplicates by ID)
      const merged = [
        ...remoteTasks,
        ...localTasks.filter(
          (local) => !remoteTasks.some((remote) => remote.id === local.id)
        ),
      ];

      setTasks(merged);

      // Save merged list to localStorage
      localStorage.setItem("tasks", JSON.stringify(merged));

      setLoading(false);
    };

    loadTasks();
  }, []);

  // ---- FILTERS ----
  const filteredTasks = tasks
    .filter((task) => filterStatus === "all" || task.status === filterStatus)
    .filter((task) =>
      task.title.toLowerCase().includes(searchTerm.toLowerCase())
    );

  // ---- STAT CALC ----
  const totalTasks = tasks.length;
  const todoCount = tasks.filter((t) => t.status === "todo").length;
  const inProgressCount = tasks.filter((t) => t.status === "inprogress").length;
  const completedCount = tasks.filter((t) => t.status === "completed").length;

  const pieData = [
    { name: "To Do", value: todoCount },
    { name: "In Progress", value: inProgressCount },
    { name: "Completed", value: completedCount },
  ];

  const COLORS = ["#FFBB28", "#0088FE", "#00C49F"];

  const lineData = [
    { day: "Mon", tasks: 5 },
    { day: "Tue", tasks: 8 },
    { day: "Wed", tasks: 4 },
    { day: "Thu", tasks: 10 },
    { day: "Fri", tasks: 7 },
    { day: "Sat", tasks: 6 },
    { day: "Sun", tasks: 3 },
  ];

  // ---- STATUS UPDATE ----
  const handleStatusChange = (taskId, newStatus) => {
    const updated = tasks.map((t) =>
      t.id === taskId ? { ...t, status: newStatus } : t
    );

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // ---- DELETE ----
  const handleDelete = (taskId) => {
    if (!window.confirm("Delete this task?")) return;

    const updated = tasks.filter((t) => t.id !== taskId);

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // ---- SEARCH ----
  const handleSearch = (e) => setSearchTerm(e.target.value);

  // ---- EDIT ----
  const handleEdit = (task) => {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description);
  };

  const handleSaveEdit = (taskId) => {
    const updated = tasks.map((t) =>
      t.id === taskId
        ? { ...t, title: editTitle, description: editDescription }
        : t
    );

    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setEditingTaskId(null);
  };

  const handleCancelEdit = () => setEditingTaskId(null);

  if (loading) return <div className="loading">Loading Dashboard...</div>;

  return (
    <div className="dashboard-container">
      {/* Search Bar */}
      <div className="search-bar-container">
        <input
          type="text"
          placeholder="Search tasks..."
          value={searchTerm}
          onChange={handleSearch}
          className="search-input-dashboard"
        />
      </div>

      {/* Stats Cards */}
      <div className="stats-cards">
        <div className="card clickable" onClick={() => setFilterStatus("all")}>
          <h3>Total Tasks</h3>
          <p>{totalTasks}</p>
        </div>
        <div className="card clickable" onClick={() => setFilterStatus("todo")}>
          <h3>To Do</h3>
          <p>{todoCount}</p>
        </div>
        <div className="card clickable" onClick={() => setFilterStatus("inprogress")}>
          <h3>In Progress</h3>
          <p>{inProgressCount}</p>
        </div>
        <div className="card clickable" onClick={() => setFilterStatus("completed")}>
          <h3>Completed</h3>
          <p>{completedCount}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="charts-section">
        <div className="chart-card">
          <h3>Task Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={100}
                innerRadius={50}
                label
              >
                {pieData.map((entry, idx) => (
                  <Cell key={idx} fill={COLORS[idx % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>Tasks Completed Over Week</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={lineData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <CartesianGrid stroke="#ccc" strokeDasharray="5 5" />
              <Line type="monotone" dataKey="tasks" stroke="#0088FE" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Tasks */}
      <div className="tasks-section">
        <h3>
          {filterStatus === "all"
            ? "All Tasks"
            : `${filterStatus.charAt(0).toUpperCase() + filterStatus.slice(1)} Tasks`}
        </h3>

        <div className="cards-grid">
          {filteredTasks.length > 0 ? (
            filteredTasks.map((task) => (
              <div key={task.id} className="task-card">
                {editingTaskId === task.id ? (
                  <>
                    <input
                      className="edit-input"
                      value={editTitle}
                      onChange={(e) => setEditTitle(e.target.value)}
                    />
                    <textarea
                      className="edit-textarea"
                      value={editDescription}
                      onChange={(e) => setEditDescription(e.target.value)}
                    />
                  </>
                ) : (
                  <>
                    <h4>{task.title}</h4>
                    <p>{task.description}</p>
                  </>
                )}

                <p>
                  <strong>Status:</strong>{" "}
                  <select
                    value={task.status}
                    onChange={(e) =>
                      handleStatusChange(task.id, e.target.value)
                    }
                    className={`status-dropdown ${task.status}`}
                  >
                    <option value="todo">To Do</option>
                    <option value="inprogress">In Progress</option>
                    <option value="completed">Completed</option>
                  </select>
                </p>

                <div className="card-actions">
                  {editingTaskId === task.id ? (
                    <>
                      <button className="save-btn" onClick={() => handleSaveEdit(task.id)}>
                        Save
                      </button>
                      <button className="cancel-btn" onClick={handleCancelEdit}>
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button className="edit-btn" onClick={() => handleEdit(task)}>
                      Edit
                    </button>
                  )}

                  <button className="delete-btn" onClick={() => handleDelete(task.id)}>
                    ×
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p>No tasks found.</p>
          )}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="recent-activity">
        <h3>Recent Activity</h3>
        <ul>
          {activities.map((act) => (
            <li key={act.id}>
              <span>{act.activity}</span>
              <span className="time">{act.time}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Dashboard;
