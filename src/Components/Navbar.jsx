import React from "react";
import '../App.css';
// import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>Feane</h2>

      <ul className="nav-links">
        <li>
            HOME
          {/* <Link to="/">Home</Link> */}
        </li>
        <li>
            ABOUT
          {/* <Link to="/about">About</Link> */}
        </li>
        <li>
            MENU
          {/* <Link to="/contact">Contact</Link> */}
        </li>
        <li>
BOOK TABLE
        </li>
        <img src="" alt="contact" />
        <img src="" alt="cart" />
        <img src="" alt="search" />

        <button>Order Online</button>
      </ul>
    </nav>
  );
};

export default Navbar;
