// Date: December 22, 2026
// Day 12 - React Bug Hunt: Props, Lists and Keys

// Badge Component

function Badge({ text }) {
  return <span className="badge">{text}</span>;
}


// Project Card Component

// Fix 1: Default props for missing values
function ProjectCard({ title, tags = [], featured = false }) {
  return (
    // Fix 2: class changed to className
    <div className="card">
      <h3>{title}</h3>

      {featured && <Badge text="Featured" />}

      <ul>
        {/* Fix 3: Implicit return using parentheses */}
        {tags.map((tag) => (
          <li key={tag}>{tag}</li>
        ))}
      </ul>
    </div>
  );
}


// Main App Component

function App() {
  const projects = [
    {
      id: 1,
      title: "To-Do App",
      tags: ["JS", "localStorage"],
      featured: true
    },
    {
      id: 2,
      title: "Users Loader",
      tags: ["fetch", "async"],
      featured: false
    },
    {
      id: 3,
      title: "Portfolio"
    }
  ];

  return (
    <div>
      <h1>My Projects</h1>

      {projects.map((p) => (
        <ProjectCard
          key={p.id} // Fix 4: Unique key
          title={p.title}
          tags={p.tags}
          featured={p.featured}
        />
      ))}
    </div>
  );
}

export default App;


/* QUICK MEMORY CHEAT SHEET

BUGS AND FIXES
-> class in JSX -> Use className.
-> map() with {} -> Explicit return required.
-> map() with () -> Implicit return.
-> undefined.map() -> Runtime error.
-> Missing array prop -> Default to [].
-> Missing list key -> Use stable unique ID.

IMPORTANT CONCEPTS
-> featured && <Badge /> -> Show only when true.
-> Default props handle missing or undefined values.
-> Components can render other components.
-> Empty array.map() returns an empty array.
-> Keys are required for each mapped list.

DON'T FORGET
-> Check console for errors and warnings.
-> Test components with missing props.
-> Check every map() for return and key.
-> Fixing one bug can reveal another bug.

MAIN PATTERN
Data -> map() -> Props + Key -> Component -> UI

*/