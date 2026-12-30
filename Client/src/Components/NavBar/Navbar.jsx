import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "./images/logo.png";
import { useLogout } from "../../hooks/useLogout";
import { useAuthContext } from "../../hooks/UseAuthContext";

const Navbar = () => {
  const { logout } = useLogout();
  const { user } = useAuthContext();
  
  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="navbar-container" aria-label="Main navigation">
      <Link className="logo-container" to="/" aria-label="PetFinds home">
        <img className="navbar-logo" src={logo} alt="" />
        <p>PetFinds</p>
      </Link>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end>Home</NavLink>
        </li>
        <li>
          <NavLink to="/services">Services</NavLink>
        </li>
        <li>
          <NavLink to="/pets">Pets</NavLink>
        </li>
        <li>
          <NavLink to="/matchmaker">AI Pet Matchmaker</NavLink>
        </li>
        <li>
          <NavLink to="/profile">Profile</NavLink>
        </li>
        <li>
          <NavLink to="/contact">Contact Us</NavLink>
        </li>
      </ul>
      <div className="logout-username">
        <p>Welcome {user?.userName || "User"}!</p>
        <button type="button" onClick={handleLogout} className="Navbar-button">
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
