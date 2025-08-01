import React from 'react';
import { NavLink } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-center">
        <h1 className="logo">Recipe Finder</h1>
        <ul className="nav-links">
          <li><NavLink to="/" end>Home</NavLink></li>
          <li><NavLink to="/recipes">Recipes</NavLink></li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
