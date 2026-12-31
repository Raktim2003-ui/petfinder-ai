import React from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "./images/logo.png";
import { useLogout } from "../../hooks/useLogout";
import { useAuthContext } from "../../hooks/UseAuthContext";

// Reusable class builder so active and inactive nav links share exact original pill styles
const navLinkClass = ({ isActive }) =>
  [
    "font-oxygen rounded-[20px] border-2 px-2 py-[5px] text-[15px] font-bold no-underline max-md:block",
    isActive
      ? "border-hover-orange bg-hover-orange text-white shadow-[1.5px_1.5px_3px_var(--color-hover-orange)]"
      : "border-white text-black hover:border-hover-orange hover:bg-hover-orange hover:text-white hover:shadow-[1.5px_1.5px_3px_var(--color-hover-orange)]",
  ].join(" ");

// Main sticky top navigation bar displayed on all authenticated pages
const Navbar = () => {
  const { logout } = useLogout();
  const { user } = useAuthContext();

  // Signs out the current user by clearing localStorage and resetting AuthContext state
  const handleLogout = () => {
    logout();
  };

  return (
    <nav
      className="sticky top-0 z-[100] mx-auto box-border flex w-full items-center justify-between gap-5 border-b border-black/[0.08] bg-white px-[35px] py-5 shadow-[0_4px_12px_rgba(0,0,0,0.1)] max-[1180px]:flex-wrap max-[1180px]:justify-center max-[1180px]:gap-y-[10px] max-[1180px]:px-6 max-[1180px]:py-[14px] max-md:flex-col max-md:items-stretch max-md:gap-3 max-md:px-4 max-md:py-3"
      aria-label="Main navigation"
    >
      <Link
        className="flex shrink-0 items-center justify-center text-black no-underline max-md:mb-[10px] max-md:self-center"
        to="/"
        aria-label="PetFinds home"
      >
        <img className="w-[54px]" src={logo} alt="" />
        <p className="font-oxygen ml-[10px] text-[29px]">PetFinds</p>
      </Link>

      <ul className="m-0 flex list-none flex-wrap items-center justify-center gap-1 p-0 max-[1180px]:flex-[1_1_600px] max-md:mb-[10px] max-md:w-full max-md:flex-initial max-md:gap-[6px]">
        {[
          { to: "/", label: "Home", end: true },
          { to: "/services", label: "Services" },
          { to: "/pets", label: "Pets" },
          { to: "/matchmaker", label: "AI Pet Matchmaker" },
          { to: "/profile", label: "Profile" },
          { to: "/contact", label: "Contact Us" },
        ].map(({ to, label, end }) => (
          <li key={to} className="block max-md:flex-[1_1_140px] max-md:text-center">
            <NavLink to={to} end={end} className={navLinkClass}>
              {label}
            </NavLink>
          </li>
        ))}
      </ul>

      <div className="flex shrink-0 flex-row items-center justify-around max-md:mb-[10px] max-md:w-full max-md:flex-wrap max-md:justify-center max-md:gap-2">
        <p className="mr-[10px] max-md:mr-0 max-md:max-w-full max-md:text-center max-md:[overflow-wrap:anywhere]">
          Welcome {user?.userName || "User"}!
        </p>
        <button
          type="button"
          onClick={handleLogout}
          className="font-oxygen h-[42px] w-[100px] cursor-pointer rounded-[20px] border-2 border-brand-orange bg-brand-orange text-[15px] font-bold text-white shadow-[1.5px_1.5px_3px_var(--color-brand-orange)] transition-all duration-300 ease-in-out hover:scale-105 hover:animate-btn-bounce hover:border-hover-orange hover:bg-hover-orange hover:text-white hover:shadow-[2px_2px_5px_var(--color-hover-orange)]"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default Navbar;

/* === OLD CODE (normal CSS version) ===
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
=== END OLD CODE === */
