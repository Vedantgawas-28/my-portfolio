import { Link } from "react-router-dom";
import { useState } from "react";

function Navbar() {

  // 👇 This line creates menu state (fixes your error)
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar-container">
      <nav className="navbar">

        <h2 className="logo">Vedant<span>.</span></h2>

        {/* Menu icon for mobile */}
        <div 
          className="menu-icon" 
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

        <ul className={menuOpen ? "nav-links active" : "nav-links"}>
          <li><Link to="/" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li><Link to="/about" onClick={() => setMenuOpen(false)}>About</Link></li>
          <li><Link to="/skills" onClick={() => setMenuOpen(false)}>Skills</Link></li>
          <li><Link to="/projects" onClick={() => setMenuOpen(false)}>Projects</Link></li>

          {/* Download CV Button */}
          <li>
            <a className="download-btn" href="/vedant_resume.pdf" download>Download CV</a>
          </li>
        </ul>

      </nav>
    </header>
  );
}

export default Navbar;
