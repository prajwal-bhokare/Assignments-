// Get elements from the DOM
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const errorMsg = document.getElementById("errorMsg");
const taskList = document.getElementById("taskList");
const totalTasksSpan = document.getElementById("totalTasks");
const completedTasksSpan = document.getElementById("completedTasks");

// Update total and completed task counts
function updateCounts() {
    const allTasks = taskList.querySelectorAll(".task-item");
    const completedTasks = taskList.querySelectorAll(".task-item.completed");

    totalTasksSpan.textContent = allTasks.length;
    completedTasksSpan.textContent = completedTasks.length;
}

// Create and add a new task element
function addTask(taskText) {
    const li = document.createElement("li");
    li.className = "task-item";

    // Left section: checkbox + text
    const taskLeft = document.createElement("div");
    taskLeft.className = "task-left";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task-checkbox";

    const span = document.createElement("span");
    span.className = "task-text";
    span.textContent = taskText;

    // Toggle completed state and strikethrough styling
    checkbox.addEventListener("change", function () {
        li.classList.toggle("completed", checkbox.checked);
        updateCounts();
    });

    taskLeft.appendChild(checkbox);
    taskLeft.appendChild(span);

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "delete-btn";
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {
        li.remove();
        updateCounts();
    });

    li.appendChild(taskLeft);
    li.appendChild(deleteBtn);
    taskList.appendChild(li);

    updateCounts();
}

// Handle form submission
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    // Prevent adding empty tasks
    if (taskText === "") {
        errorMsg.textContent = "Please enter a task before adding.";
        taskInput.focus();
        return;
    }

    errorMsg.textContent = "";
    addTask(taskText);
    taskInput.value = "";
    taskInput.focus();
});
