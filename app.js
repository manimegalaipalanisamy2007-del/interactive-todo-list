const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCount = document.getElementById("task-count");
const clearCompleted = document.getElementById("clear-completed");
const filterButtons = document.querySelectorAll(".filter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// Save tasks
function saveTasks() {
localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display tasks
function displayTasks() {
taskList.innerHTML = "";

let filteredTasks = tasks.filter(task => {
    if (currentFilter === "active") return !task.completed;
    if (currentFilter === "done") return task.completed;
    return true;
});

filteredTasks.forEach(task => {
    const li = document.createElement("li");
    li.className = "task-item";

    if (task.completed) {
        li.classList.add("completed");
    }

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    checkbox.addEventListener("change", () => {
        task.completed = checkbox.checked;
        saveTasks();
        displayTasks();
    });

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task.text;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.addEventListener("click", () => {
        tasks = tasks.filter(t => t.id !== task.id);
        saveTasks();
        displayTasks();
    });

    li.append(checkbox, span, deleteButton);
    taskList.appendChild(li);
});

const remaining = tasks.filter(task => !task.completed).length;
taskCount.textContent = remaining + " tasks left";

}

// Add new task
taskForm.addEventListener("submit", function(event) {
event.preventDefault();

const text = taskInput.value.trim();

if (text === "") {
    alert("Please enter a task!");
    return;
}

tasks.push({
    id: Date.now(),
    text: text,
    completed: false
});

taskInput.value = "";
saveTasks();
displayTasks();

});

// Filter tasks
filterButtons.forEach(button => {
button.addEventListener("click", () => {
filterButtons.forEach(btn => btn.classList.remove("active"));

    button.classList.add("active");
    currentFilter = button.dataset.filter;

    displayTasks();
});

});

// Clear completed tasks
clearCompleted.addEventListener("click", () => {
tasks = tasks.filter(task => !task.completed);
saveTasks();
displayTasks();
});

// Load saved tasks
displayTasks();