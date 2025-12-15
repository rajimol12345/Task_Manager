import React, { useEffect, useState } from "react";
import axios from "axios";
import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import "./MyTasks.css";

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newTask, setNewTask] = useState({
    title: "",
    description: "",
    status: "todo",
  });
  const [showForm, setShowForm] = useState(false);
  const [editingTask, setEditingTask] = useState(null);

  // Load tasks from localStorage or db.json
  useEffect(() => {
    const loadTasks = async () => {
      const localData = localStorage.getItem("tasks");

      if (localData && JSON.parse(localData).length > 0) {
        setTasks(JSON.parse(localData));
        setLoading(false);
        return;
      }

      try {
        const res = await axios.get("/db.json");
        const loadedTasks = res.data.tasks || [];
        setTasks(loadedTasks);
        localStorage.setItem("tasks", JSON.stringify(loadedTasks));
      } catch (err) {
        console.error("db.json not found, using default sample tasks.");

        const sample = [
          {
            id: 1,
            title: "Welcome Task",
            description: "This is a default sample task.",
            status: "todo",
          },
        ];

        setTasks(sample);
        localStorage.setItem("tasks", JSON.stringify(sample));
      }

      setLoading(false);
    };

    loadTasks();
  }, []);

  const getTasksByStatus = (status) => tasks.filter((t) => t.status === status);

  const chartData = [
    { name: "To Do", value: getTasksByStatus("todo").length },
    { name: "In Progress", value: getTasksByStatus("inprogress").length },
    { name: "Completed", value: getTasksByStatus("completed").length },
  ];

  const COLORS = ["#FFBB28", "#0088FE", "#00C49F"];

  // Delete task
  const handleDelete = (id) => {
    if (window.confirm("Delete this task?")) {
      const updated = tasks.filter((t) => t.id !== id);
      setTasks(updated);
      localStorage.setItem("tasks", JSON.stringify(updated));
    }
  };

  // Change status
  const handleStatusChange = (id, status) => {
    const updated = tasks.map((t) => (t.id === id ? { ...t, status } : t));
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  // Input change for new task
  const handleInputChange = (field, value) => {
    setNewTask({ ...newTask, [field]: value });
  };

  // Create new task
  const handleCreateTask = () => {
    if (!newTask.title.trim()) {
      alert("Title is required");
      return;
    }

    const newId = tasks.length > 0 ? Math.max(...tasks.map((t) => t.id)) + 1 : 1;
    const created = { ...newTask, id: newId };
    const updatedList = [...tasks, created];

    setTasks(updatedList);
    localStorage.setItem("tasks", JSON.stringify(updatedList));

    setNewTask({ title: "", description: "", status: "todo" });
    setShowForm(false);
  };

  // Start editing a task
  const startEditing = (task) => {
    setEditingTask({ ...task });
  };

  // Save edited task
  const saveEdit = () => {
    const updated = tasks.map((t) => (t.id === editingTask.id ? editingTask : t));
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
    setEditingTask(null);
  };

  if (loading) return <div className="loading">Loading tasks...</div>;

  return (
    <div className="mytasks-container">
      <h1>My Tasks Dashboard</h1>

      {/* Pie Chart */}
      <div className="graph-container">
        <ResponsiveContainer width="100%" height={350}>
          <PieChart>
            <Pie
              data={chartData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={50}
              paddingAngle={5}
              label
            >
              {chartData.map((entry, idx) => (
                <Cell key={idx} fill={COLORS[idx % COLORS.length]} stroke="#fff" strokeWidth={2} />
              ))}
            </Pie>
            <Tooltip />
            <Legend verticalAlign="bottom" />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Create Task Section */}
      <div className="create-task-section">
        <button onClick={() => setShowForm(!showForm)} className="create-btn">
          {showForm ? "Cancel" : "Create New Task"}
        </button>

        {showForm && (
          <div className="create-task-form">
            <input
              type="text"
              placeholder="Task Title"
              value={newTask.title}
              onChange={(e) => handleInputChange("title", e.target.value)}
            />
            <textarea
              placeholder="Task Description"
              value={newTask.description}
              onChange={(e) => handleInputChange("description", e.target.value)}
            />
            <select
              value={newTask.status}
              onChange={(e) => handleInputChange("status", e.target.value)}
            >
              <option value="todo">To Do</option>
              <option value="inprogress">In Progress</option>
              <option value="completed">Completed</option>
            </select>
            <button onClick={handleCreateTask} className="save-btn">
              Save Task
            </button>
          </div>
        )}
      </div>

      {/* Task Cards */}
      <div className="task-cards-container">
        <h2>All Tasks</h2>

        <div className="cards-grid">
          {tasks.length === 0 ? (
            <p>No tasks found.</p>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className="task-card">
                <button
                  onClick={() => handleDelete(task.id)}
                  className="delete-btn top-delete-btn"
                >
                  ×
                </button>

                {!editingTask || editingTask.id !== task.id ? (
                  <>
                    <h3>{task.title}</h3>
                    <p>{task.description}</p>
                    <p>
                      <strong>Status:</strong>{" "}
                      <select
                        value={task.status}
                        onChange={(e) => handleStatusChange(task.id, e.target.value)}
                        className={`status-dropdown ${task.status}`}
                      >
                        <option value="todo">To Do</option>
                        <option value="inprogress">In Progress</option>
                        <option value="completed">Completed</option>
                      </select>
                    </p>
                    <button onClick={() => startEditing(task)} className="edit-btn">
                      Edit
                    </button>
                  </>
                ) : (
                  <div className="edit-task-form">
                    <input
                      type="text"
                      value={editingTask.title}
                      onChange={(e) =>
                        setEditingTask({ ...editingTask, title: e.target.value })
                      }
                    />
                    <textarea
                      value={editingTask.description}
                      onChange={(e) =>
                        setEditingTask({ ...editingTask, description: e.target.value })
                      }
                    />
                    <select
                      value={editingTask.status}
                      onChange={(e) =>
                        setEditingTask({ ...editingTask, status: e.target.value })
                      }
                    >
                      <option value="todo">To Do</option>
                      <option value="inprogress">In Progress</option>
                      <option value="completed">Completed</option>
                    </select>
                    <button onClick={saveEdit} className="save-btn">
                      Save Changes
                    </button>
                    <button onClick={() => setEditingTask(null)} className="cancel-btn">
                      Cancel
                    </button>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyTasks;
