const taskInput = document.getElementById("taskInput");
const taskDateTime = document.getElementById("taskDateTime");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const themeToggle = document.getElementById("themeToggle");

const totalCount = document.getElementById("totalCount");
const completedCount = document.getElementById("completedCount");
const filterButtons = document.querySelectorAll(".filter-btn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

/* Save Tasks */
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

/* Update Counter */
function updateCounter() {
  totalCount.textContent = tasks.length;
  completedCount.textContent = tasks.filter(t => t.completed).length;
}

/* Render Tasks */
function renderTasks() {
  taskList.innerHTML = "";

  let filteredTasks = tasks.filter(task => {
    if (currentFilter === "completed") return task.completed;
    if (currentFilter === "pending") return !task.completed;
    return true;
  });

  filteredTasks.forEach((task, index) => {
    const li = document.createElement("li");

    const taskInfo = document.createElement("div");
    taskInfo.innerHTML = `
      <span class="${task.completed ? "completed" : ""}">
        ${task.text}
      </span>
      <br>
      <small>${task.dateTime ? new Date(task.dateTime).toLocaleString() : ""}</small>
    `;

    const actions = document.createElement("div");
    actions.className = "task-actions";

    const completeBtn = document.createElement("button");
    completeBtn.textContent = "✔";
    completeBtn.onclick = () => {
      task.completed = !task.completed;
      saveTasks();
      renderTasks();
    };

    const editBtn = document.createElement("button");
    editBtn.textContent = "✏";
    editBtn.onclick = () => {
      const newText = prompt("Edit task:", task.text);
      if (newText) {
        task.text = newText;
        saveTasks();
        renderTasks();
      }
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.onclick = () => {
      tasks = tasks.filter(t => t !== task);
      saveTasks();
      renderTasks();
    };

    actions.append(completeBtn, editBtn, deleteBtn);
    li.append(taskInfo, actions);
    taskList.appendChild(li);
  });

  updateCounter();
}

/* Add Task */
addTaskBtn.addEventListener("click", () => {
  if (taskInput.value.trim() === "") return;

  tasks.push({
    text: taskInput.value,
    dateTime: taskDateTime.value,
    completed: false
  });

  taskInput.value = "";
  taskDateTime.value = "";
  saveTasks();
  renderTasks();
});

/* Filter */
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");
    currentFilter = btn.dataset.filter;
    renderTasks();
  });
});

/* Theme Toggle */
themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  localStorage.setItem("theme", document.body.classList.contains("dark"));
});

/* Load Theme */
if (localStorage.getItem("theme") === "true") {
  document.body.classList.add("dark");
}

/* Initial Render */
renderTasks();
