function ProjectCard({
  title,
  description,
  link = "#",
  tags = [],
  featured = false
}) {
  return (
    <div className="card">

      {featured === true && (
        <span className="badge">Featured</span>
      )}

      <h3>{title}</h3>
      <p>{description}</p>

      <div className="tag-list">
        {tags.map(tag => (
          <span className="tag" key={tag}>
            {tag}
          </span>
        ))}
      </div>

      <a className="btn" href={link}>
        View Project
      </a>

    </div>
  );
}

export default ProjectCard;