let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let filter = "all";

// Save tasks
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Add task
function addTask() {
  const input = document.getElementById("taskInput");
  const text = input.value.trim();

  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text,
    completed: false
  });

  input.value = "";
  saveTasks();
  renderTasks();
}

// Toggle complete
function toggleTask(id) {
  tasks = tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
  );

  saveTasks();
  renderTasks();
}

// Delete task
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);

  saveTasks();
  renderTasks();
}

// Filter
function filterTasks(type) {
  filter = type;
  renderTasks();
}

// Render
function renderTasks() {
  const list = document.getElementById("taskList");
  const count = document.getElementById("taskCount");

  list.innerHTML = "";

  let filteredTasks = tasks;

  if (filter === "completed") {
    filteredTasks = tasks.filter(t => t.completed);
  } else if (filter === "pending") {
    filteredTasks = tasks.filter(t => !t.completed);
  }

  // Empty state
  if (filteredTasks.length === 0) {
    list.innerHTML = "<p class='empty'>No tasks found</p>";
  } else {
    filteredTasks.forEach(task => {
      const li = document.createElement("li");

    li.innerHTML = `
  <div style="display:flex; align-items:center; gap:10px;">
    <input type="checkbox" 
      ${task.completed ? "checked" : ""} 
      onchange="toggleTask(${task.id})"
    >
    <span class="${task.completed ? 'completed' : ''}">
      ${task.text}
    </span>
  </div>

  <button onclick="deleteTask(${task.id})">
    <i class="fas fa-trash"></i>
  </button>
`;

      list.appendChild(li);
    });
  }

  // Counts
  const total = tasks.length;
  const completed = tasks.filter(t => t.completed).length;
  const pending = total - completed;

  count.innerText = `Total: ${total} | Completed: ${completed} | Pending: ${pending}`;
}

// Enter key support
document.getElementById("taskInput").addEventListener("keypress", function(e) {
  if (e.key === "Enter") {
    addTask();
  }
});

// Initial load
renderTasks();