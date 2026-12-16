// 1. Application State
let tasks = [];
let nextId = 1;

// 2. DOM Selection
const form = document.querySelector("#form");
const taskInput = document.querySelector("#taskInput");
const list = document.querySelector("#list");
const error = document.querySelector("#error");
const counter = document.querySelector("#counter");


// 3. Render Tasks
function render() {
    list.textContent = "";

    // Update task counter
    const doneCount = tasks.filter(task => task.done).length;
    const pendingCount = tasks.length - doneCount;

    counter.textContent = `${pendingCount} pending, ${doneCount} done`;

    // Handle empty list
    if (tasks.length === 0) {
        const li = document.createElement("li");
        li.textContent = "No tasks yet";
        list.appendChild(li);
        return;
    }

    // Create elements for each task
    tasks.forEach(task => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const doneBtn = document.createElement("button");
        const deleteBtn = document.createElement("button");

        // Display task title and status
        span.textContent = task.title;

        if (task.done) {
            span.classList.add("done");
        }

        // Set button text
        doneBtn.textContent = task.done ? "Undo" : "Done";
        deleteBtn.textContent = "Delete";

        // Connect buttons to their respective tasks
        doneBtn.addEventListener("click", () => {
            toggleTask(task.id);
        });

        deleteBtn.addEventListener("click", () => {
            deleteTask(task.id);
        });

        // Attach elements to the webpage
        li.append(span, doneBtn, deleteBtn);
        list.appendChild(li);
    });
}


// 4. Add a New Task
function addTask(title) {
    tasks.push({
        id: nextId++,
        title,
        done: false
    });

    render();
}


// 5. Toggle Task Status
function toggleTask(id) {
    tasks = tasks.map(task =>
        task.id === id
            ? { ...task, done: !task.done }
            : task
    );

    render();
}


// 6. Delete a Task
function deleteTask(id) {
    tasks = tasks.filter(task => task.id !== id);

    render();
}


// 7. Form Submission and Validation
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


// 8. Initial Page Render
render();


/*
MAIN LEARNINGS
-> State stores data; render() displays data.
-> push() adds, map() updates, filter() removes.
-> nextId++ assigns the current ID, then increments it.
-> Closure helps each button remember its task ID.
-> append() attaches multiple child elements.

WHAT NOT TO FORGET
-> Clear the old list before rendering to avoid duplicates.
-> Use unique IDs instead of array indexes.
-> Update the counter before the empty-list return.
-> preventDefault() prevents default form submission.
-> trim() + early return prevents empty tasks.
-> textContent displays user input safely as plain text.

FUTURE IMPORTANT
-> map() + spread updates objects without direct mutation.
-> Calculate counters from state instead of storing separately.
-> Separate data operations, event handling and rendering.
-> In-memory data disappears when the page reloads.

REMEMBER THE PATTERN
-> Event -> Function -> State Change -> Render -> UI
*/