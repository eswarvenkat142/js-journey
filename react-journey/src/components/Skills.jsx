function Skills({ skills }) {
  return (
    <section className="skills" id="skills">
      <h2>My Skills</h2>

      <div className="skill-list">
        {skills.map(skill => (
          <span className="skill" key={skill}>
            {skill}
          </span>
        ))}
      </div>
    </section>
  );
}

export default Skills;