const students = [
  { name: "Ravi", marks: 72 },
  { name: "Sita", marks: 35 },
  { name: "Arun", marks: 90 },
  { name: "Meena", marks: 58 },
  { name: "Kiran", marks: 81 }
];

const list = document.querySelector("#students");
const summary = document.querySelector("#summary");

//Build renderStudents()
function renderStudents(students) {
  list.textContent = "";

  if (students.length === 0) {
    const li = document.createElement("li");
    li.textContent = "No students";
    list.appendChild(li);
    return;
  }

  students.forEach((student) => {
    const li = document.createElement("li");

    const status = student.marks >= 40 ? "Pass" : "Fail";
    li.textContent = `${student.name} - ${student.marks} (${status})`;
    li.classList.add(status === "Pass" ? "pass" : "fail");

    list.appendChild(li);
  });
}



//Build renderSummary()
function renderSummary(students) {
  if (students.length === 0) {
    summary.textContent = "No data";
    return;
  }

  const total = students.reduce((sum, student) => sum + student.marks, 0);
  const average = (total / students.length).toFixed(1);
  const topper = students.reduce((best, student) =>
    student.marks > best.marks ? student : best
  );

  summary.textContent = `Total: ${total} | Average: ${average} | Topper: ${topper.name}`;
}

//Build showFailedOnly()
function showFailedOnly(students) {
  const failed = students.filter((student) => student.marks < 40);

  renderStudents(failed);
}

renderStudents(students);
renderSummary(students);
//showFailedOnly(students);

/*
DOM SELECTION
-> document.querySelector("#students") = find the list
-> document.querySelector("#summary") = find the paragraph
-> Incorrect selector can return null

DYNAMIC RENDERING
-> createElement("li") = create a list item
-> textContent = insert plain text
-> classList.add() = apply CSS class
-> appendChild() = attach element to the DOM
-> list.textContent = "" = clear old items

TERNARY OPERATOR
-> condition ? trueValue : falseValue
-> marks >= 40 ? "Pass" : "Fail"
-> Short alternative to simple if-else
-> Exactly 40 marks is also Pass

FOREACH
-> students.forEach(student => {}) = visit every student
-> Use when performing an action on each item
-> Useful for creating DOM elements

REDUCE - TOTAL
-> reduce((sum, student) => sum + student.marks, 0)
-> sum = accumulated marks
-> student = current student object
-> 0 = initial value
-> Final result = 336

REDUCE - TOPPER
-> reduce((best, student) =>
     student.marks > best.marks ? student : best)
-> best = current highest-scoring student
-> student = current student being compared
-> Without initial value, first student becomes best
-> reduce() can return an entire object, not just a number
-> Equal marks keep the first highest-scoring student

AVERAGE
-> Average = total / number of students
-> toFixed(1) = format to one decimal place
-> toFixed() returns a string, not a number

FILTER
-> filter(student => student.marks < 40)
-> Returns a new array containing matching students
-> Original array remains unchanged
-> Failed student = Sita

FUNCTION REUSABILITY
-> renderStudents(students) = display all students
-> renderStudents(failed) = display filtered students
-> Same function works with different input arrays
-> Avoid rewriting the same DOM logic
-> showFailedOnly() changes the list, not the summary

EDGE CASES
-> Empty array = display meaningful message
-> return = stop function execution early
-> 0 / 0 produces NaN
-> Empty reduce() without initial value throws TypeError
-> Repeated rendering must not create duplicates
-> No failed students = display "No students"

COMMON MISTAKES
-> Forgetting to clear the list before rendering
-> Forgetting to append newly created elements
-> Using wrong HTML IDs or CSS class names
-> Calculating average before checking empty data
-> Using innerHTML with untrusted user input
-> Expecting data changes to automatically update the DOM

EXPECTED OUTPUT
-> Total: 336 | Average: 67.2 | Topper: Arun
-> Ravi - 72 (Pass)
-> Sita - 35 (Fail)
-> Arun - 90 (Pass)
-> Meena - 58 (Pass)
-> Kiran - 81 (Pass)

CORE MEMORY PATTERNS
-> DOM: Find -> Create -> Fill -> Attach
-> Render: Clear -> Check -> Loop -> Create -> Attach
-> Summary: Check -> Calculate -> Display
-> Filter: Select -> Reuse -> Render
-> Frontend: Data -> Process -> Render -> UI
*/