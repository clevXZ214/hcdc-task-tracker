let tasks = [
    {
        id: 1,
        title: "JavaScript Activity 1: DOM Manipulation",
        subject: "Web Development",
        type: "Laboratory Activity",
        deadline: "2026-12-12",
        completed: false
    },
    {
        id: 2,
        title: "Entity-Relationship Diagram (ERD) Design",
        subject: "Information Management",
        type: "Project",
        deadline: "2026-12-15",
        completed: false
    },
    {
        id: 3,
        title: "Prelim Quiz: Logic Gates & Truth Tables",
        subject: "Discrete Structures",
        type: "Quiz",
        deadline: "2026-12-05",
        completed: true
    }
];

let currentFilter = "all";

const taskForm = document.getElementById("task-form");
const titleInput = document.getElementById("task-title");
const subjectInput = document.getElementById("subject-name");
const typeInput = document.getElementById("task-type");
const deadlineInput = document.getElementById("task-deadline");
const errorMessage = document.getElementById("error-message");

const taskListContainer = document.getElementById("task-list");
const emptyMessage = document.getElementById("empty-message");

const totalTasksEl = document.getElementById("total-tasks");
const pendingTasksEl = document.getElementById("pending-tasks");
const completedTasksEl = document.getElementById("completed-tasks");
const filterButtons = document.querySelectorAll(".filter-btn");

function updateDashboard() {
    const total = tasks.length;
    let completedCount = 0;

    for (let i = 0; i < tasks.length; i++) {
        if (tasks[i].completed) {
            completedCount++;
        }
    }

    const pendingCount = total - completedCount;

    totalTasksEl.textContent = total;
    pendingTasksEl.textContent = pendingCount;
    completedTasksEl.textContent = completedCount;
}

function renderTasks() {
    taskListContainer.innerHTML = "";

    const filteredTasks = tasks.filter(function(task) {
        if (currentFilter === "pending") {
            return task.completed === false;
        } else if (currentFilter === "completed") {
            return task.completed === true;
        }
        return true; // 'all'
    });

    if (filteredTasks.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }

    filteredTasks.forEach(function(task) {
        const card = document.createElement("div");
        card.className = "task-card";
        if (task.completed) {
            card.classList.add("completed");
        }

        const statusLabel = task.completed ? "Completed" : "Pending";
        const toggleBtnText = task.completed ? "Mark Pending" : "Mark Completed";

        card.innerHTML = `
            <div class="task-info">
                <h3>${escapeHTML(task.title)}</h3>
                <div class="task-meta">
                    <span><strong>Subject:</strong> ${escapeHTML(task.subject)}</span>
                    <span><strong>Deadline:</strong> ${escapeHTML(task.deadline)}</span>
                    <span class="badge badge-type">${escapeHTML(task.type)}</span>
                    <span class="badge badge-status">${statusLabel}</span>
                </div>
            </div>
            <div class="task-actions">
                <button type="button" class="btn-complete" data-id="${task.id}">
                    ${toggleBtnText}
                </button>
                <button type="button" class="btn-delete" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskListContainer.appendChild(card);
    });

    updateDashboard();
}

taskForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Prevent page reload

    const title = titleInput.value.trim();
    const subject = subjectInput.value.trim();
    const type = typeInput.value;
    const deadline = deadlineInput.value;

    if (title === "" || subject === "" || type === "" || deadline === "") {
        errorMessage.textContent = "Please complete all fields (Task Title, Subject Name, Task Type, and Deadline).";
        return;
    }

    errorMessage.textContent = "";

    const newTask = {
        id: Date.now(), // Unique timestamp ID
        title: title,
        subject: subject,
        type: type,
        deadline: deadline,
        completed: false
    };

    tasks.push(newTask);
    taskForm.reset();
    renderTasks();
});

taskListContainer.addEventListener("click", function(event) {
    const target = event.target;
    const taskId = Number(target.getAttribute("data-id"));

    if (!taskId) return;

    if (target.classList.contains("btn-complete")) {
        for (let i = 0; i < tasks.length; i++) {
            if (tasks[i].id === taskId) {
                tasks[i].completed = !tasks[i].completed;
                break;
            }
        }
        renderTasks();
    }

    if (target.classList.contains("btn-delete")) {
        tasks = tasks.filter(function(task) {
            return task.id !== taskId;
        });
        renderTasks();
    }
});

filterButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        currentFilter = button.getAttribute("data-filter");
        renderTasks();
    });
});

function escapeHTML(str) {
    const div = document.createElement("div");
    div.textContent = str;
    return div.innerHTML;
}

renderTasks();