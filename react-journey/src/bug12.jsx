import { useState, useEffect } from "react";

const BASE_URL = "https://jsonplaceholder.typicode.com";

function App() {
  const [posts, setPosts] = useState([]); // Fix 4
  const [userId, setUserId] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Fetch posts
  useEffect(() => {
    async function loadPosts() {
      try {
        setLoading(true);
        setError(""); // Edge case B

        const response = await fetch(
          `${BASE_URL}/posts?userId=${userId}`
        );

        // Edge case A
        if (!response.ok) {
          throw new Error(
            `Request failed with status ${response.status}`
          );
        }

        const data = await response.json(); // Fix 1 added await
        setPosts(data);

      } catch (err) {
        setError(err.message);

      } finally {
        setLoading(false);
      }
    }

    loadPosts();
  }, [userId]); // Fix 3 changed [] to [userId]

  return (
    <div>
      <h1>Posts</h1>

      <select
        value={userId}
        onChange={e => setUserId(Number(e.target.value))}
      >
        <option value={1}>User 1</option>
        <option value={2}>User 2</option>
        <option value={3}>User 3</option>
      </select>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : (
        <>
          <p>Showing {posts.length} posts</p>

          <ul>
            {posts.map(p => (
              <li key={p.id}>{p.title}</li> // Fix 2 added key={p.id}
            ))}
          </ul>
        </>
      )}
    </div>
  );
}

export default App;

/*
BUGS & FIXES

1. Missing await
   -> Promise instead of array -> posts.map() fails.
   -> Fix: await response.json().

2. Missing key
   -> React list warning.
   -> Fix: key={p.id}.

3. Wrong dependency array
   -> Dropdown changes but API doesn't fetch again.
   -> Fix: [userId] instead of [].

4. Undefined initial state
   -> length, map and filter may fail.
   -> Fix: useState([]).

EDGE CASES
-> Missing response.ok -> HTTP errors go undetected.
-> setError("") -> Clear previous request errors.
-> finally -> Stop loading after success or failure.
-> Early returns can hide dropdown and prevent recovery.

IMPORTANT PATTERN
Dropdown -> State change -> Effect -> Fetch
         -> Update posts -> Display UI.

FUTURE REMINDERS
-> Include changing API parameters in dependencies.
-> Dropdown values are strings; Number() converts them.
-> Ignore or cancel outdated requests when switching quickly.
-> Console -> Errors and warnings.
-> Network -> Requests, status and responses.
-> Fix one bug at a time -> Save -> Test again.

*/