function Navbar({ links }) {
  return (
    <nav className="navbar">
      <span className="logo">Eswar.dev</span>

      <div className="links">
        {links.map(link => (
          <a key={link.id} href={link.href}>
            {link.label}
          </a>
        ))}
      </div>
    </nav>
  );
}

export default Navbar;