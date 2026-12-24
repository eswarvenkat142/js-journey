function Hero({ name, role }) {
  return (
    <header className="hero" id="home">
      <h1>{name}</h1>
      <p>{role}</p>
      <a className="btn" href="#projects">
        View My Projects
      </a>
    </header>
  );
}

export default Hero;