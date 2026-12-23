//1.1 Build the counter
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   function add() {
//     setCount(c => c + 1);
//   }

//   function subtract() {
//     setCount(c => Math.max(0, c - 1));
//   }

//   function reset() {
//     setCount(0);
//   }

//   return (
//     <div>
//       <h1>React Counter</h1>

//       <p>Count: {count}</p>

//       <button onClick={add}>+</button>
//       <button onClick={subtract}>-</button>
//       <button onClick={reset}>Reset</button>
//     </div>
//   );
// }

// export default App;

// //1.2
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   function add() {
//     setCount(c => c + 1);
//   }

//   return (
//     <div>
//       <p>Count: {count}</p>
//       <button onClick={add}>+</button>
//     </div>
//   );
// }

// export default App;

//1.3 bug hunt
// import { useState } from "react";

// function App() {
//   const [count, setCount] = useState(0);
//   const [items, setItems] = useState(["a"]);

//   return (
//     <div>
//       <p>{count}</p>

//       {/* Fix 1: Pass a function instead of calling the setter */}
//       <button onClick={() => setCount(c => c + 1)}>
//         +
//       </button>

//       {/* Fix 2: Create a new array instead of mutating */}
//       <button onClick={() => setItems(prev => [...prev, "b"])}>
//         Add
//       </button>

//       <p>Items: {items.length}</p>
//     </div>
//   );
// }

// export default App;

//2.1 Live Preview and Character Counter
// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");

//   return (
//     <div>
//       <h1>Live Text Preview</h1>

//       <input
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter your name"
//       />

//       <p>You typed: {name}</p>
//       <p>{name.length} characters</p>

//       <button onClick={() => setName("")}>
//         Clear
//       </button>
//     </div>
//   );
// }

// export default App;

//2.2 to do form

// import { useState } from "react";

// function App() {
//   // State
//   const [title, setTitle] = useState("");
//   const [tasks, setTasks] = useState([]);
//   const [error, setError] = useState("");

//   // Add task
//   function handleSubmit(e) {
//     e.preventDefault();

//     const trimmed = title.trim();

//     if (trimmed === "") {
//       setError("Please enter a task");
//       return;
//     }

//     const newTask = {
//       id: Date.now(),
//       title: trimmed
//     };

//     setTasks(prev => [...prev, newTask]);

//     setTitle("");
//     setError("");
//   }

//   // Delete task
//   function deleteTask(id) {
//     setTasks(prev => prev.filter(task => task.id !== id));
//   }

//   // UI
//   return (
//     <div>
//       <h1>My To-Do List</h1>

//       <form onSubmit={handleSubmit}>
//         <input
//           value={title}
//           onChange={e => setTitle(e.target.value)}
//           placeholder="Enter a task"
//         />

//         <button type="submit">Add</button>
//       </form>

//       <p style={{ color: "red" }}>{error}</p>

//       <p>Total tasks: {tasks.length}</p>

//       {tasks.length === 0 ? (
//         <p>No tasks yet</p>
//       ) : (
//         <ul>
//           {tasks.map(task => (
//             <li key={task.id}>
//               {task.title}

//               <button onClick={() => deleteTask(task.id)}>
//                 Delete
//               </button>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default App;

//2.3 form bug 
import { useState } from "react";

function App() {
  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  function handleChange(e) {
    const field = e.target.name;
    const value = e.target.value;

    // Fix 2: Preserve existing fields
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  }

  return (
    <div>
      {/* Fix 1: Added missing onChange */}
      <input
        name="name"
        value={form.name}
        onChange={handleChange}
      />

      <input
        name="email"
        value={form.email}
        onChange={handleChange}
      />

      <p>{form.name} / {form.email}</p>
    </div>
  );
}

export default App;

/*
1. REACT STATE

-> useState() -> Remembers data across renders.
-> const [value, setValue] = useState(initialValue).
-> Normal variable changes don't trigger rendering.
-> State setter schedules a UI update.
-> State is a snapshot; setter doesn't immediately change it.
-> Call hooks at the top level, not inside conditions or loops.


2. STATE UPDATES AND EVENTS

-> Fixed value       -> setCount(0)
-> Previous value    -> setCount(c => c + 1)
-> Prevent negatives -> Math.max(0, c - 1)

-> onClick={add} -> Pass function.
-> onClick={() => remove(id)} -> Pass function with argument.
-> onClick={add()} -> Executes during rendering. WRONG!

-> Never directly mutate state arrays or objects.
-> Create new arrays and objects instead.


3. CONTROLLED INPUTS

-> value={name} -> State to input (display).
-> onChange     -> Input to state (update).
-> e.target.value -> Current typed text.
-> setName("") -> Automatically clears input.
-> Missing onChange -> Read-only controlled input.
-> name.length -> Derived data; no extra state needed.


4. FORMS AND VALIDATION

-> onSubmit belongs on the form.
-> preventDefault() -> Stops default form submission.
-> trim() -> Removes surrounding spaces.
-> Empty input -> Set error and return.
-> Valid input -> Process data and clear input/error.


5. ARRAY STATE PATTERNS

Add:
setItems(prev => [...prev, newItem])

Delete:
setItems(prev => prev.filter(item => item.id !== id))

Update / Toggle:
setItems(prev => prev.map(item =>
  item.id === id ? { ...item, done: !item.done } : item
))

-> map() -> Display or update items.
-> filter() -> Remove selected items.
-> Spread -> Preserve existing data.
-> key -> Stable, unique identity for list items.


6. MULTIPLE INPUTS - ONE STATE OBJECT

-> name attribute must match the state property.
-> e.target.name  -> Which field?
-> e.target.value -> What value?
-> ...prev -> Preserve other fields.
-> [field] -> Dynamic property name.

setForm(prev => ({
  ...prev,
  [field]: value
}));

-> Without spread, other properties are lost.
-> State setters replace objects, not merge them.


7. IMPORTANT BUG HUNT REMINDERS

-> Cannot type? Check onChange.
-> Page reloads? Check preventDefault().
-> Too many re-renders? Check immediate function calls.
-> Data changes but UI doesn't? Check state mutation.
-> Duplicate keys? Never use array length as an ID.
-> Date.now() can also produce duplicate IDs.
-> Prefer an independent counter or crypto.randomUUID().
-> Old error remains? Clear error after success.


========================================
MAIN PATTERNS TO REMEMBER
========================================

Controlled Input:
Type -> onChange -> Update State -> UI

Form:
Submit -> Prevent Default -> Validate
       -> Update State -> Clear Input/Error

List:
State Array -> map() -> JSX -> UI

React:
Event -> State Update -> Re-render -> Updated UI

Don't manually change the screen.
Change the state, and React updates the screen.

*/