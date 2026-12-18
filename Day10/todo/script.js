// 1. Application State
let tasks = loadTasks();
let nextId = Math.max(0, ...tasks.map(task => task.id)) + 1;
let currentFilter = "all";


// 2. DOM Selection
const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const list = document.querySelector("#list");
const error = document.querySelector("#error");
const counter = document.querySelector("#counter");


// 3. Save Tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// 4. Load Tasks
function loadTasks() {
    const saved = localStorage.getItem("tasks");

    if (saved === null) return [];

    try {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) ? parsed : [];
    } catch (error) {
        return [];
    }
}


// 5. Render Tasks
function render() {
    list.textContent = "";

    // Count all tasks
    const doneCount = tasks.filter(task => task.done).length;
    const pendingCount = tasks.length - doneCount;

    counter.textContent = `${pendingCount} pending, ${doneCount} done`;

    // Filter tasks for display
    let visibleTasks = tasks;

    if (currentFilter === "pending") {
        visibleTasks = tasks.filter(task => !task.done);
    }

    if (currentFilter === "done") {
        visibleTasks = tasks.filter(task => task.done);
    }

    // Handle empty view
    if (visibleTasks.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No tasks in this view";
        list.appendChild(li);
        return;
    }

    // Render visible tasks
    visibleTasks.forEach(task => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const doneBtn = document.createElement("button");
        const deleteBtn = document.createElement("button");

        span.textContent = task.title;

        if (task.done) {
            span.classList.add("done");
        }

        doneBtn.textContent = task.done ? "Undo" : "Done";
        deleteBtn.textContent = "Delete";

        doneBtn.addEventListener("click", () => {
            toggleTask(task.id);
        });

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        li.append(span, doneBtn, deleteBtn);
        list.appendChild(li);
    });
}


// 6. Add a New Task
function addTask(title) {
    tasks.push({ id: nextId++, title, done: false });

    saveTasks();
    render();
}


// 7. Toggle Task Status
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, done: !task.done }
            : task
    );

    saveTasks();
    render();
}


// 8. Delete a Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    saveTasks();
    render();
}


// 9. Clear Completed Tasks
function clearCompleted() {
    tasks = tasks.filter(task => !task.done);

    saveTasks();
    render();
}


// 10. Form Submission and Validation
form.addEventListener("submit", e => {
    e.preventDefault();

    const title = taskInput.value.trim();

    if (title === "") {
        error.textContent = "Please enter a task";
        return;
    }

    error.textContent = "";

    addTask(title);

    taskInput.value = "";
});


// 11. Filter Button Events
document.querySelector("#allBtn").addEventListener("click", () => {
    currentFilter = "all";
    render();
});

document.querySelector("#pendingBtn").addEventListener("click", () => {
    currentFilter = "pending";
    render();
});

document.querySelector("#doneBtn").addEventListener("click", () => {
    currentFilter = "done";
    render();
});


// 12. Clear Completed Button Event
document.querySelector("#clearCompletedBtn")
    .addEventListener("click", clearCompleted);


// 13. Initial Page Render
render();


/*


-> localStorage stores data even after page refresh or browser restart.
-> localStorage stores values as strings, not actual arrays or objects.
-> JSON.stringify() converts JS data into JSON text for storage.
-> JSON.parse() converts JSON text back into JS data.
-> getItem() returns null when the key does not exist.
-> try/catch prevents corrupted JSON from crashing the application.
-> Array.isArray() checks whether loaded data is actually an array.
-> Function declarations can be called before their written definition.

-> Initialize tasks using loadTasks(), not an empty array.
-> Math.max(0, ...tasks.map(task => task.id)) + 1 restores the ID counter.
-> map() extracts IDs; spread (...) expands them into individual values.
-> Including 0 prevents Math.max() from returning -Infinity for empty arrays.
-> Never use tasks.length + 1 for generating unique task IDs.
-> Duplicate IDs can cause multiple tasks to be toggled or deleted.

-> currentFilter represents UI state; tasks represents application data.
-> visibleTasks controls what is displayed without removing actual data.
-> filter(task => task.done) keeps completed tasks.
-> filter(task => !task.done) keeps pending tasks.
-> Assign filtered results to tasks only when modifying actual data.
-> Counters should use all tasks, not just visibleTasks.
-> Check visibleTasks.length when handling an empty view.
-> Changing filters requires render(), not saveTasks().

-> Add, toggle, delete and clear completed must save and render.
-> Updating a JS variable does not automatically update localStorage.
-> Updating localStorage does not automatically update the DOM.
-> Pass function references to event listeners, not immediate function calls.
-> Keep storage, rendering, data operations and events separate.

REMEMBER THE PATTERNS:

-> Application Start: Load -> Restore State -> Render.
-> Data Change: Event -> Update State -> Save -> Render.
-> Filter Change: Event -> Update Filter -> Render.
-> Save: JS Data -> JSON.stringify -> localStorage.
-> Load: localStorage -> JSON.parse -> JS Data.
-> Clear Completed: Filter Pending -> Save -> Render.
*/