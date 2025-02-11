import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navigation.css';

const Navigation = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <nav className="ggr-nav">
      <button className="mobile-menu-toggle" onClick={toggleMenu}>
        {isMenuOpen ? '✕' : '☰'}
      </button>
      <ul className={`ggr-nav-list ${isMenuOpen ? 'active' : ''}`}>
        <div className="nav-left-section">
          <li className="ggr-nav-item">
            <Link to="/" className="nav-logo nav-logo--dark">
              aerpace
            </Link>
          </li>
          <li className="ggr-nav-item">
            <Link to="/aerverse" className="ggr-nav-link nav-list__link--dark">
              <span>aerVerse</span>
            </Link>
          </li>
          <li className="ggr-nav-item">
            <Link to="/aerdock" className="ggr-nav-link nav-list__link--dark">
              <span>aerDock</span>
            </Link>
          </li>
          <li className="ggr-nav-item">
            <Link to="/aerwing" className="ggr-nav-link nav-list__link--dark">
              <span>aerWing</span>
            </Link>
          </li>
          <li className="ggr-nav-item">
            <Link to="/aercar" className="ggr-nav-link nav-list__link--dark">
              <span>aerCar</span>
            </Link>
          </li>
          <li className="ggr-nav-item">
            <Link to="/racers" className="ggr-nav-link nav-list__link--dark">
              <span>Racers</span>
            </Link>
          </li>
        </div>

        <div className="nav-right-section">
          <li className="ggr-nav-item ggr-nav-item--investors">
            <Link to="/investor" className="ggr-nav-link nav-list__link--dark">
              <span>Investors</span>
            </Link>
          </li>
        </div>
      </ul>
    </nav>
  );
};

export default Navigation;
