const title = document.querySelector("#title");
const notes = document.querySelectorAll(".note");
console.log(title.textContent);       
title.textContent = "Hello, Eswar";

notes.forEach((note, index) => {
    if(index===1){
        note.classList.add("highlight");
    }
  note.textContent = `Note ${index + 1}`;
});

const list = document.querySelector("#list");

//Excercise-2.1
// const item = document.createElement("li");   
// item.textContent = "Learn DOM";              
// list.appendChild(item);
// list.remove();


//Excercise-2.2
// const tasks = [
//   { id: 1, title: "Learn DOM", done: true },
//   { id: 2, title: "Solve DSA", done: false }
// ];

// function renderTasks(tasks) {
//   // Missing: list.textContent = "";

//   tasks.forEach((task) => {
//     const li = document.createElement("li");
//     li.textContent = task.title;
//     if (task.done) {
//       li.classList.add("done");
//     }
//     list.appendChild(li);
//   });
// }


// renderTasks(tasks);
// renderTasks(tasks);



//Excercise-2.3
const tasks = [
  { id: 1, title: "Learn DOM", done: true },
  { id: 2, title: "Solve DSA", done: false }
];

function renderTasks(tasks) {
  list.textContent = ""; // 1. Always clear old items first

  // 2. Edge case: handle an empty array
  if (tasks.length === 0) {
    const emptyItem = document.createElement("li");
    emptyItem.textContent = "No tasks yet";
    list.appendChild(emptyItem);
    return; 
  }

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.textContent = task.title;
    if (task.done) {
      li.classList.add("done");
    }
    list.appendChild(li);
  });
}

renderTasks([]);

/*
DOM
-> DOM = browser's object representation of HTML
-> document = entry point to access the webpage
-> JavaScript changes the DOM to update the webpage

SELECTING ELEMENTS
-> querySelector("#title") = first matching element
-> querySelectorAll(".note") = all matching elements
-> # = ID selector
-> . = class selector
-> querySelector() returns null if no match
-> querySelectorAll() returns an empty NodeList if no match

CHANGING ELEMENTS
-> element.textContent = read or change text
-> element.classList.add("class") = add class
-> element.classList.remove("class") = remove class
-> element.classList.toggle("class") = add or remove class
-> element.style.color = "red" = change inline style
-> Prefer CSS classes over direct styling

FOREACH
-> forEach((item, index) => {}) = visit every item
-> Index starts from 0
-> index === 1 means the second element
-> index + 1 gives human-friendly numbering

CREATING ELEMENTS
-> document.createElement("li") = create element in memory
-> item.textContent = "Text" = fill the element
-> list.appendChild(item) = attach element to the list
-> Create -> Fill -> Attach

REMOVING ELEMENTS
-> item.remove() = remove individual item
-> list.remove() = remove entire list from DOM
-> list.textContent = "" = clear all children, keep the list

RENDERING
-> Rendering = converting data into visible UI
-> forEach() = create one element for every object
-> task.done = check whether task is completed
-> classList.add("done") = apply completed-task styling
-> Changing an array does not automatically update the DOM
-> Call renderTasks() again after changing data

EDGE CASES
-> tasks.length === 0 = check for empty data
-> Display a meaningful message for empty data
-> return = stop function execution early
-> Clear old elements before rendering again

SECURITY
-> textContent = treats input as plain text
-> innerHTML = parses input as HTML
-> Untrusted input with innerHTML can cause XSS attacks
-> Prefer createElement() and textContent for user data

COMMON MISTAKES
-> Creating an element without attaching it
-> Removing the parent instead of the child
-> Forgetting to clear old items before rendering
-> Using incorrect IDs or class names
-> Accessing elements before HTML is loaded
-> Running browser DOM code directly in Node.js

CORE MEMORY PATTERNS
-> Find -> Store -> Change
-> Create -> Fill -> Attach
-> Clear -> Check -> Loop -> Create -> Fill -> Attach
-> Data -> Render -> UI
*/