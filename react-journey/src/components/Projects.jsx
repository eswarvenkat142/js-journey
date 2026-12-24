import { useState } from "react";
import ProjectCard from "./ProjectCard";

function Projects({ projects }) {
  const [filter, setFilter] = useState("All");

  const visibleProjects =
    filter === "All"
      ? projects
      : projects.filter(p => p.featured === true);

  return (
    <section className="projects" id="projects">
      <h2>My Projects</h2>

      {/* Filter buttons */}
      <div className="filter-buttons">
        <button onClick={() => setFilter("All")}>
          All
        </button>

        <button onClick={() => setFilter("Featured")}>
          Featured
        </button>
      </div>

      {/* Display projects */}
      <div className="project-list">
        {visibleProjects.length === 0 ? (
          <p>No projects in this view</p>
        ) : (
          visibleProjects.map(p => (
            <ProjectCard
              key={p.id}
              title={p.title}
              description={p.description}
              link={p.link}
              tags={p.tags}
              featured={p.featured}
            />
          ))
        )}
      </div>
    </section>
  );
}

export default Projects;