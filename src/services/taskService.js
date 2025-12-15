// src/services/taskService.js

export const loadTasks = async () => {
  let localTasks = [];
  let remoteTasks = [];

  // LocalStorage
  const localData = localStorage.getItem("tasks");
  if (localData) {
    try {
      localTasks = JSON.parse(localData);
    } catch {
      localTasks = [];
    }
  }

  // db.json
  try {
    const res = await fetch("/db.json");
    const json = await res.json();
    remoteTasks = json.tasks || [];
  } catch {
    remoteTasks = [];
  }

  // Merge without duplicates
  const merged = [
    ...remoteTasks,
    ...localTasks.filter(
      (l) => !remoteTasks.some((r) => r.id === l.id)
    ),
  ];

  // Save back into localStorage for global sync
  localStorage.setItem("tasks", JSON.stringify(merged));

  return merged;
};

export const saveTasks = (tasks) => {
  localStorage.setItem("tasks", JSON.stringify(tasks));
};
