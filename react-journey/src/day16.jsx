// import { useState, useEffect } from "react";

// function App() {
//   const [count, setCount] = useState(0);

//   useEffect(() => {
//     console.log("Effect ran");
//     document.title = `Clicked ${count} times`;
//   }, [count]);

//   return (
//     <button onClick={() => setCount(count + 1)}>
//       Clicked {count} times
//     </button>
//   );
// }

// export default App;

// //1.2
// import { useState, useEffect } from "react";

// function loadName() {
//   try {
//     const saved = localStorage.getItem("name");

//     if (saved === null) return "";

//     const parsed = JSON.parse(saved);

//     return typeof parsed === "string" ? parsed : "";
//   } catch (error) {
//     return "";
//   }
// }

// function App() {
//   const [name, setName] = useState(() => loadName());

//   useEffect(() => {
//     localStorage.setItem("name", JSON.stringify(name));
//   }, [name]);

//   return (
//     <div>
//       <input
//         value={name}
//         onChange={e => setName(e.target.value)}
//         placeholder="Enter your name"
//       />

//       <h2>Hello, {name}!</h2>
//     </div>
//   );
// }

// export default App;

// //1.3 
// import { useState, useEffect } from "react";

// function App() {
//   const [seconds, setSeconds] = useState(0);

//   useEffect(() => {
//     const id = setInterval(() => {
//       setSeconds(s => s + 1);
//     }, 1000);

//     return () => clearInterval(id); // Fix: Cleanup
//   }, []);

//   return <p>{seconds}</p>;
// }

// export default App;

// 2.1 build user dashboard

// import { useState, useEffect } from "react";

// const BASE_URL = "https://jsonplaceholder.typicode.com";

// function App() {
//   // 1. States
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   // 2. Fetch users
//   useEffect(() => {
//     async function loadUsers() {
//       try {
//         const response = await fetch(`${BASE_URL}/users`);

//         if (!response.ok) {
//           throw new Error(
//             `Request failed with status ${response.status}`
//           );
//         }

//         const data = await response.json();
//         setUsers(data);

//       } catch (err) {
//         setError(err.message);

//       } finally {
//         setLoading(false);
//       }
//     }

//     loadUsers();
//   }, []);

//   // 3. Loading and error UI
//   if (loading) return <p>Loading...</p>;

//   if (error)
//     return (
//       <p style={{ color: "red" }}>
//         Could not load users: {error}
//       </p>
//     );

//   // 4. Success UI
//   return (
//     <ul>
//       {users.map(u => (
//         <li key={u.id}>
//           {u.name} - {u.email}
//         </li>
//       ))}
//     </ul>
//   );
// }

// export default App;
// 2.3 search bar added

// import { useState, useEffect } from "react";

// const BASE_URL = "https://jsonplaceholder.typicode.com";

// function App() {
//   // 1. States
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");
//   const [search, setSearch] = useState("");

//   // 2. Fetch users
//   useEffect(() => {
//     async function loadUsers() {
//       try {
//         const response = await fetch(`${BASE_URL}/users`);

//         if (!response.ok) {
//           throw new Error(
//             `Request failed with status ${response.status}`
//           );
//         }

//         const data = await response.json();
//         setUsers(data);

//       } catch (err) {
//         setError(err.message);

//       } finally {
//         setLoading(false);
//       }
//     }

//     loadUsers();
//   }, []);

//   // 3. Derived data
//   const visible = users.filter(u =>
//     u.name.toLowerCase().includes(search.toLowerCase())
//   );

//   // 4. Display UI
//   return (
//     <div>
//       <h1>Users Dashboard</h1>

//       <input
//         value={search}
//         onChange={e => setSearch(e.target.value)}
//         placeholder="Search by name..."
//       />

//       {loading ? (
//         <p>Loading...</p>
//       ) : error ? (
//         <p style={{ color: "red" }}>
//           Could not load users: {error}
//         </p>
//       ) : visible.length === 0 ? (
//         <p>No users found</p>
//       ) : (
//         <ul>
//           {visible.map(u => (
//             <li key={u.id}>
//               {u.name} - {u.email}
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

// export default App;

// 2.3 bug hunt
// import { useState, useEffect } from "react";

// function App() {
//   const [users, setUsers] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     // Fix 1: Inner async function
//     async function loadUsers() {
//       // Fix 3: Proper error handling
//       try {
//         const response = await fetch(
//           "https://jsonplaceholder.typicode.com/users"
//         );

//         if (!response.ok) {
//           throw new Error(
//             `Request failed with status ${response.status}`
//           );
//         }

//         const data = await response.json();
//         setUsers(data);

//       } catch (err) {
//         setError(err.message);

//       } finally {
//         setLoading(false);
//       }
//     }

//     loadUsers();
//   }, []); // Fix 2: Dependency array

//   if (loading) return <p>Loading...</p>;

//   if (error) {
//     return <p style={{ color: "red" }}>{error}</p>;
//   }

//   return (
//     <ul>
//       {users.map(u => (
//         <li key={u.id}>{u.name}</li>
//       ))}
//     </ul>
//   );
// }

// export default App;


/*
1. USEEFFECT
-> useState remembers data; useEffect handles side effects.
-> API calls, localStorage, timers, document.title.

   No array -> After every committed render.
   []       -> On initial mount.
   [value]  -> On mount + whenever value changes.

2. CLEANUP & STRICTMODE
-> Cleanup runs before effect re-runs and on unmount.
-> setInterval() -> Store ID -> clearInterval(id).
-> StrictMode in development:
   Setup -> Cleanup -> Setup (extra initial cycle).

3. LAZY INITIALIZATION
-> useState(loadName())     -> Evaluated on every render.
-> useState(() => loadName()) -> Evaluated during initialization.
-> StrictMode may call the initializer twice in development.

   LocalStorage:
   Load -> Parse -> Restore state.
   State changes -> useEffect -> Stringify -> Save.

4. API FETCHING
-> Never make the effect callback itself async.
-> Normal effect -> Inner async function -> Call function.
-> await fetch() -> HTTP response.
-> await response.json() -> Actual parsed data.
-> Missing await -> Promise instead of data.

5. ERROR HANDLING
-> HTTP error (404, 500):
   Server replies -> response.ok false -> throw -> catch.

-> Network error (wrong domain, disconnected internet):
   fetch rejects -> Directly to catch.

-> try     -> Request and process data.
-> catch   -> Store error message.
-> finally -> Stop loading after success or failure.

6. API STATE PATTERN
-> users   = []   -> Actual data.
-> loading = true -> Waiting for response.
-> error   = ""   -> Error message.

   Fetch -> Check response -> Parse -> Update state
         -> Stop loading -> Display UI.

7. DERIVED DATA
-> users + search -> filter() -> visible.
-> If data can be calculated, avoid separate state.
-> toLowerCase() -> Case-insensitive search.
-> includes()    -> Partial matching.

8. IMPORTANT BUGS TO REMEMBER
-> State update inside effect without proper dependencies
   can cause an infinite render/request loop.
-> Async effect -> Returns Promise instead of cleanup.
-> Missing response.ok -> HTTP errors go undetected.
-> Missing finally -> Loading may remain stuck.
-> Missing cleanup -> Duplicate timers.
-> Early returns -> Can hide inputs and controls.

9. FUTURE REMINDERS
-> Initialize array state with [] instead of undefined.
-> Include changing API parameters in dependencies.
-> Clear old errors before a new request.
-> Ignore or cancel outdated API requests when needed.
-> Console -> Errors and warnings.
-> Network tab -> Requests, status and responses.

*/