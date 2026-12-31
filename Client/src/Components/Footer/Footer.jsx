import React from "react";
import { Link } from "react-router-dom";
import logo from "./images/logo.png";

// Shared style for social links in the footer
const socialLinkClass =
  "rounded-[20px] p-[5px] text-black no-underline hover:bg-brand-orange hover:text-white hover:no-underline hover:[text-shadow:2px_2px_2px_var(--color-brand-orange)]";

// Site-wide footer displaying the brand logo, contact email, social links, and copyright
const Footer = (props) => {
  return (
    <footer className="bg-text-grey pt-5 text-black">
      <div>
        <Link className="flex items-center justify-center text-black no-underline" to="/">
          <img className="w-[54px]" src={logo} alt="PetFinds Logo" />
          <p className="font-oxygen ml-[10px] text-[29px]">PetFinds</p>
        </Link>
      </div>
      <div className="bg-text-grey p-[10px] text-center leading-[1.6] text-black">
        <p>
          You can reach me at{" "}
          <a className="text-black no-underline hover:underline" href="mailto:raktimadak2003@gmail.com">
            raktimadak2003@gmail.com
          </a>
        </p>
        <p>
          <a
            className={socialLinkClass}
            href="https://www.linkedin.com/in/raktim-adak-a828a0238/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-linkedin-square"></i> Linkedin
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className={socialLinkClass}
            href="https://github.com/Raktim2003-ui"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-github"></i> GitHub
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className={socialLinkClass}
            href="https://www.instagram.com/__raktim_09/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-instagram"></i> Instagram
          </a>
        </p>
        <p>&copy; 2026 Raktim</p>
      </div>
    </footer>
  );
};

export default Footer;

/* === OLD CODE (normal CSS version) ===
import React from "react";
import { Link } from "react-router-dom";
import logo from "./images/logo.png";

const Footer = (props) => {
  return (
    <footer className="footer">
      <div>
        <Link className="logo-container" to="/">
          <img className="navbar-logo" src={logo} alt="PetFinds Logo" />
          <p>PetFinds</p>
        </Link>
      </div>
      <div className="below-footer">
        <p>
          You can reach me at{" "}
          <a className="mail-links" href="mailto:raktimadak2003@gmail.com">
            raktimadak2003@gmail.com
          </a>
        </p>
        <p>
          <a
            className="contact-links"
            href="https://www.linkedin.com/in/raktim-adak-a828a0238/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-linkedin-square"></i> Linkedin
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="https://github.com/Raktim2003-ui"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-github"></i> GitHub
          </a>
          &nbsp;&nbsp;|&nbsp;&nbsp;
          <a
            className="contact-links"
            href="https://www.instagram.com/__raktim_09/"
            target="_blank"
            rel="noopener noreferrer"
          >
            <i className="fa fa-instagram"></i> Instagram
          </a>
        </p>
        <p>&copy; 2026 Raktim</p>
      </div>
    </footer>
  );
};

export default Footer;
=== END OLD CODE === */
