// 1. Basic localStorage Operations
localStorage.setItem("name", "Eswar");

console.log(localStorage.getItem("name"));
console.log(localStorage.getItem("unknown")); // null


// 2. String vs Number in localStorage
// localStorage.setItem("visits", 5);

console.log(localStorage.getItem("visits") + 1); // String concatenation if key exists


// 3. Persistent Visit Counter
let visits = Number(localStorage.getItem("visits")) || 0;

visits = visits + 1;

localStorage.setItem("visits", visits);

console.log(`You have visited ${visits} times`);


// 4. Saving Arrays and Objects
const sampleTasks = [
  { id: 1, title: "Learn JavaScript", done: false },
  { id: 2, title: "Learn Python", done: true }
];

localStorage.setItem("tasks", JSON.stringify(sampleTasks));


// 5. Safe Loading with Error Handling
function loadTasks() {
  const saved = localStorage.getItem("tasks");

  if (saved === null) return [];

  try {
    return JSON.parse(saved);
  } catch (error) {
    console.log("Invalid saved data:", error.message);
    return [];
  }
}

let tasks = loadTasks();

console.log(tasks);


// 6. DOM Selection
const usersList = document.querySelector("#users");
const statusMsg = document.querySelector("#statusMsg");
const loadBtn = document.querySelector("#loadBtn");


// 7. Render Users
function renderUsers(users) {
  usersList.textContent = ""; // Prevent duplicate rendering

  users.forEach((user) => {
    const li = document.createElement("li");

    li.textContent = `${user.name} - ${user.email}`;

    usersList.appendChild(li);
  });
}


// 8. Fetch Users with Loading and Error States
async function loadUsers() {
  loadBtn.disabled = true; // Prevent repeated requests
  statusMsg.textContent = "Loading...";

  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    if (!response.ok) {
      throw new Error(`Request failed with status ${response.status}`);
    }

    const users = await response.json();

    renderUsers(users);

    statusMsg.textContent = ""; // Clear loading message

  } catch (error) {
    statusMsg.textContent = `Could not load users: ${error.message}`;

  } finally {
    loadBtn.disabled = false; // Restore button after success or failure
  }
}


// 9. Connect Button Event
loadBtn.addEventListener("click", loadUsers);


/*

LOCALSTORAGE:

-> Normal variables lose their data after page refresh.
-> localStorage preserves data across refreshes and browser restarts.
-> setItem(key, value) saves or overwrites data.
-> getItem(key) retrieves data as a string or returns null.
-> removeItem(key) removes a specific key.
-> clear() removes all localStorage data for the current origin.
-> localStorage stores strings, not actual arrays or objects.
-> Number() converts stored numeric strings into numbers.
-> Number(null) returns 0.
-> || 0 provides a fallback for falsy values, including NaN.
-> JSON.stringify() converts JS data into JSON text.
-> JSON.parse() converts JSON text back into JS data.
-> Use null check + try/catch when loading saved data.
-> Updating a variable does not automatically update localStorage.

API AND UI STATES:

-> An API request generally has Loading, Success and Error states.
-> Show a loading message before starting the request.
-> disabled = true prevents repeated clicks during loading.
-> response.ok checks whether the HTTP status is successful.
-> fetch() does not automatically reject for HTTP 404 or 500 errors.
-> throw new Error() sends execution to the catch block.
-> await response.json() converts the response body into JS data.
-> catch handles network, parsing and manually thrown errors.
-> finally executes after try/catch, whether successful or failed.
-> Use finally for cleanup and restoring disabled buttons.
-> Clear previous DOM elements before rendering new data.
-> Display meaningful error messages instead of only console errors.

IMPORTANT FOR FUTURE:

-> Use localStorage for themes, carts, preferences and drafts.
-> Never store passwords or sensitive secrets in localStorage.
-> Pages on the same origin share localStorage.
-> Use different storage keys for different applications.
-> Validate parsed data before using it in real applications.
-> Loading and error states are essential for good user experience.
-> finally is useful for stopping loaders and enabling buttons.
-> Keep fetching, rendering and event handling separate.

REMEMBER THE PATTERNS:

-> Save: JS Data -> JSON.stringify -> localStorage.
-> Load: localStorage -> JSON.parse -> JS Data.
-> Persistence: Load -> Update State -> Save -> Render.
-> API: Loading -> Fetch -> Check -> Parse -> Render.
-> Failure: Error -> Catch -> Display Message.
-> Cleanup: Success or Failure -> Finally -> Restore UI.
*/