// Date: December 22, 2026
// Day 12 - React Basics, Components, Props, Lists and Keys


// Exercise 1.1 - JSX and JavaScript Variables

// function App() {
//   const name = "Eswar Venkat Vanum";
//   const role = "Aspiring Full Stack Developer";

//   return (
//     <div className="page">
//       <h1>{name}</h1>
//       <p>{role}</p>
//     </div>
//   );
// }

// export default App;


// Exercise 1.2 - Creating and Combining Components

// function Navbar() {
//   return (
//     <nav className="navbar">
//       <span className="logo">Eswar.dev</span>

//       <div className="links">
//         <a href="#home">Home</a>
//         <a href="#skills">Skills</a>
//         <a href="#projects">Projects</a>
//       </div>
//     </nav>
//   );
// }


// function Hero() {
//   const name = "Eswar Venkat Vanum";
//   const role = "AIML Student & Aspiring Full Stack Developer";

//   return (
//     <header className="hero" id="home">
//       <h1>{name}</h1>
//       <p>{role}</p>
//       <a href="#projects" className="btn">
//         View My Projects
//       </a>
//     </header>
//   );
// }


// function Footer() {
//   return (
//     <footer>
//       <p>&copy; 2026 Eswar Venkat Vanum</p>

//       <a
//         href="https://github.com/eswarvenkat142"
//         target="_blank"
//         rel="noopener noreferrer"
//       >
//         GitHub Profile
//       </a>
//     </footer>
//   );
// }


// function App() {
//   return (
//     <>
//       <Navbar />
//       <Hero />
//       <Footer />
//     </>
//   );
// }

// export default App;


// Exercise 1.3 - JSX Bug Hunt

// function Card() { // Fix: Capitalized component name
//   return (
//     <div className="card"> {/* Fix: className */}
//       <h2>Title</h2>
//       <p>Description</p> {/* Fix: Single parent element */}
//     </div>
//   );
// }

// function App() {
//   return <Card />;
// }

// export default App;


// Exercise 2.1 - Props and Reusable Components

// function ProjectCard({ title, description, link }) {
//   return (
//     <div className="card">
//       <h3>{title}</h3>
//       <p>{description}</p>
//       <a href={link}>View Project</a>
//     </div>
//   );
// }


// function App() {
//   return (
//     <div className="projects">
//       <h2>My Projects</h2>

//       <ProjectCard
//         title="To-Do App"
//         description="Manages tasks using localStorage"
//         link="#todo"
//       />

//       <ProjectCard
//         title="Student Report"
//         description="Displays marks, average and topper"
//         link="#students"
//       />

//       <ProjectCard
//         title="Users Loader"
//         description="Fetches users from an API"
//         link="#users"
//       />
//     </div>
//   );
// }

// export default App;


// Exercise 2.2 - Lists, Keys and Conditional Rendering

// const skills = ["HTML", "CSS", "JavaScript", "Git", "React"];

// const projects = [
//   {
//     id: 1,
//     title: "To-Do App",
//     description: "Manages tasks using localStorage",
//     link: "#todo"
//   },
//   {
//     id: 2,
//     title: "Student Report",
//     description: "Displays marks, average and topper",
//     link: "#students"
//   },
//   {
//     id: 3,
//     title: "Users Loader",
//     description: "Fetches users from an API",
//     link: "#users"
//   }
// ];


// Skills Component

// function Skills() {
//   return (
//     <section className="skills">
//       <h2>My Skills</h2>

//       <div className="skill-list">
//         {skills.map((skill) => (
//           <span className="skill" key={skill}>
//             {skill}
//           </span>
//         ))}
//       </div>
//     </section>
//   );
// }


// Project Card Component

// function ProjectCard({ title, description, link }) {
//   return (
//     <div className="card">
//       <h3>{title}</h3>
//       <p>{description}</p>
//       <a href={link}>View Project</a>
//     </div>
//   );
// }


// Projects Component

// function Projects() {
//   return (
//     <section className="projects">
//       <h2>My Projects</h2>

//       <div className="project-list">
//         {projects.length === 0 ? (
//           <p>No projects yet</p>
//         ) : (
//           projects.map((project) => (
//             <ProjectCard
//               key={project.id}
//               title={project.title}
//               description={project.description}
//               link={project.link}
//             />
//           ))
//         )}
//       </div>
//     </section>
//   );
// }


// Main App Component

// function App() {
//   return (
//     <>
//       <Skills />
//       <Projects />
//     </>
//   );
// }

// export default App;


// Exercise 2.3 - Props, map() and Keys Bug Hunt

// Fix 1: Destructure the props object
function Card({ title }) {
  return <h3>{title}</h3>;
}

function App() {
  const names = ["Ravi", "Sita", "Arun"];

  return (
    <div>
      {/* Fix 2: Added return and unique key */}
      {names.map((n) => {
        return <Card key={n} title={n} />;
      })}

      <ul>
        {/* Fix 3: Added unique key */}
        {names.map((n) => (
          <li key={n}>{n}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;


/* QUICK MEMORY CHEAT SHEET

REACT BASICS
-> React = Library for building reusable UI.
-> Vite = Development server and build tool.
-> npm = Installs and manages packages.
-> main.jsx mounts App into the root element.
-> Component = Function that returns JSX.

JSX RULES
-> Component names start with capital letters.
-> Return a single parent or fragment <> </>.
-> Use className instead of class.
-> Close every JSX tag.
-> {} allows JavaScript expressions inside JSX.

PROPS
-> Props = Inputs passed from parent to child.
-> React passes props as one object.
-> function Card({ title }) extracts title.
-> title="name" passes literal text.
-> title={name} passes variable value.
-> Default props handle missing or undefined values.
-> Props are read-only.

LISTS AND CONDITIONS
-> map() converts array data into JSX elements.
-> Arrow with () -> Implicit return.
-> Arrow with {} -> Explicit return required.
-> key={item.id} gives each item a stable identity.
-> key={skill} works when skill names are unique.
-> key is not received as a normal prop.
-> condition ? trueUI : falseUI -> Two possible outputs.
-> boolean && <Component /> -> Conditional display.
-> Handle empty arrays and missing array props.

IMPORT AND EXPORT
-> export default App -> Default export.
-> import App from "./App" -> Default import.
-> export const skills -> Named export.
-> import { skills } from "./data" -> Named import.
-> ./ means current folder.
-> import "./App.css" -> Import CSS.

DON'T FORGET
-> Keep reusable components separate.
-> Prefer stable IDs instead of array indexes.
-> Check every map() for return and key.
-> Never call map() on undefined.
-> Read console errors before changing code.
-> Keep only one active App and default export.

IMPORTANT PATTERNS

Component Reusability:
Same Component -> Different Props -> Different UI

List Rendering:
Array -> map() -> Props + Key -> Component -> UI

Conditional Rendering:
Condition -> Evaluate -> Display Correct UI

React Project Structure:
Data -> App -> Components -> Browser UI

*/