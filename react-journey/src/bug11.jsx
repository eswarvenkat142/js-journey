import { useState } from "react";

function App() {
  // State
  const [text, setText] = useState("");
  const [notes, setNotes] = useState([]);
  const [error, setError] = useState("");
  const [nextId, setNextId] = useState(1);

  // Add note
  function handleSubmit(e) {
    e.preventDefault(); // Fix 2: Prevent page reload

    const trimmed = text.trim();

    if (trimmed === "") {
      setError("Please write a note");
      return;
    }

    setNotes(prev => [
      ...prev,
      { id: nextId, text: trimmed, done: false }
    ]);

    setNextId(id => id + 1); // Fix 5: Unique IDs
    setText("");
    setError(""); // Fix 6: Clear previous error
  }

  // Delete note
  function removeNote(id) {
    setNotes(prev => prev.filter(n => n.id !== id));
  }

  // Toggle note
  function toggleNote(id) {
    // Fix 4: New array and updated object
    setNotes(prev =>
      prev.map(n =>
        n.id === id ? { ...n, done: !n.done } : n
      )
    );
  }

  // UI
  return (
    <div>
      <h1>Notes</h1>

      <form onSubmit={handleSubmit}>
        {/* Fix 1: Controlled input handler */}
        <input
          value={text}
          onChange={e => setText(e.target.value)}
          placeholder="Write a note"
        />

        <button type="submit">Add</button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      <ul>
        {notes.map(n => (
          <li key={n.id}>
            {n.text} {n.done && "(done)"}

            <button onClick={() => toggleNote(n.id)}>
              Done
            </button>

            {/* Fix 3: Wait for click */}
            <button onClick={() => removeNote(n.id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>

      <p>Total: {notes.length}</p>
    </div>
  );
}

export default App;

/*
BUGS AND FIXES

-> Cannot type -> Missing onChange.
-> Page reloads -> Missing preventDefault().
-> Too many re-renders -> Immediate function call.
   Fix: onClick={() => removeNote(id)}
-> Done not updating -> Same array reference.
   Fix: map() + spread.
-> Duplicate keys -> Using notes.length as ID.
   Fix: Independent ID counter.
-> Error remains -> Missing setError("") after success.

IMPORTANT PATTERNS

Add    -> setNotes(prev => [...prev, newNote])
Delete -> setNotes(prev => prev.filter(n => n.id !== id))
Toggle -> setNotes(prev => prev.map(n =>
            n.id === id ? { ...n, done: !n.done } : n
          ))

DON'T FORGET

-> Never mutate state directly.
-> Use functional updates when depending on previous state.
-> IDs must remain unique even after deletion.
-> Read Console, inspect state and fix one bug at a time.
-> Test empty input, duplicate titles, toggle and deletion.

MAIN PATTERN

Event -> Validate -> Update State -> Re-render -> UI
*/