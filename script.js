
// ==========================================
// 1. GLOBAL VARIABLES & DOM ELEMENTS
// ==========================================

let tasks = [];
let currentFilter = "all";

const taskForm = document.getElementById("task-form");
const taskInput = document.getElementById("task-input");
const taskList = document.getElementById("task-list");
const taskCounter = document.getElementById("task-counter");

const filterButtons = document.querySelectorAll(".filter");


// ==========================================
// 2. ESCAPE HTML
// ==========================================

function escapeHTML(value) {
    return value.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[character]);
}


// ==========================================
// 3. ADD TASK
// ==========================================

function addTask(title) {

    const newTask = {
        id: Date.now(),
        title: title,
        completed: false
    };

    tasks.push(newTask);

    saveTasks();
    renderTasks();
}


// ==========================================
// 4. RENDER TASKS
// ==========================================

function renderTasks() {

    let filteredTasks = tasks;

    // Filter active tasks
    if (currentFilter === "active") {
        filteredTasks = tasks.filter(task => !task.completed);
    }

    // Filter completed tasks
    if (currentFilter === "done") {
        filteredTasks = tasks.filter(task => task.completed);
    }

    // Display tasks
    taskList.innerHTML = filteredTasks.map(task => `
        <li class="task-item ${task.completed ? "completed" : ""}"
            data-id="${task.id}">

            <span>${escapeHTML(task.title)}</span>

            <div class="task-actions">

                <button class="complete-btn">
                    ${task.completed ? "Undo" : "Done"}
                </button>

                <button class="edit-btn">
                    Edit
                </button>

                <button class="delete-btn">
                    Delete
                </button>

            </div>

        </li>
    `).join("");

    // Update counter
    const activeTasks = tasks.filter(task => !task.completed).length;

    taskCounter.textContent = `${activeTasks} active tasks`;

}


// ==========================================
// 5. TOGGLE TASK
// ==========================================

function toggleTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    task.completed = !task.completed;

    saveTasks();
    renderTasks();
}


// ==========================================
// 6. DELETE TASK
// ==========================================

function deleteTask(id) {

    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    renderTasks();
}


// ==========================================
// 7. EDIT TASK
// ==========================================

function editTask(id) {

    const task = tasks.find(task => task.id === id);

    if (!task) return;

    const newTitle = prompt("Edit your task:", task.title);

    if (newTitle === null) return;

    const cleanedTitle = newTitle.trim();

    if (cleanedTitle === "") return;

    task.title = cleanedTitle;

    saveTasks();
    renderTasks();
}


// ==========================================
// 8. EVENT DELEGATION
// ==========================================

taskList.addEventListener("click", function(event) {

    const taskElement = event.target.closest(".task-item");

    if (!taskElement) return;

    const id = Number(taskElement.dataset.id);

    if (event.target.closest(".complete-btn")) {
        toggleTask(id);
    }

    if (event.target.closest(".delete-btn")) {
        deleteTask(id);
    }

    if (event.target.closest(".edit-btn")) {
        editTask(id);
    }

});


// ==========================================
// 9. FILTER TASKS
// ==========================================

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        currentFilter = button.dataset.filter;

        // Remove active class from all buttons
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Activate selected filter
        button.classList.add("active");

        renderTasks();

    });

});


// ==========================================
// 10. LOCAL STORAGE - SAVE
// ==========================================

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


// ==========================================
// 11. LOCAL STORAGE - LOAD
// ==========================================

function loadTasks() {

    const savedTasks = localStorage.getItem("tasks");

    if (savedTasks) {

        try {
            const parsedTasks = JSON.parse(savedTasks);

            if (Array.isArray(parsedTasks)) {
                tasks = parsedTasks;
            }

        } catch (error) {
            console.error("Could not load tasks:", error);
            tasks = [];
        }

    }

}


// ==========================================
// 12. FORM SUBMISSION
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") return;

    addTask(title);

    // Clear input
    taskInput.value = "";

    // Return focus to input
    taskInput.focus();

});


// ==========================================
// 13. INITIALIZE APPLICATION
// ==========================================

loadTasks();
renderTasks();
