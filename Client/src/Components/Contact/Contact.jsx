import React from "react";
import developerPng from "./images/developer-png.png";

// Contact details array to keep markup clean and avoid repeating identical icon/link tags
const contactItems = [
  { icon: "fa fa-envelope", href: "mailto:raktimadak2003@gmail.com", label: "raktimadak2003@gmail.com" },
  { icon: "fa fa-linkedin", href: "https://www.linkedin.com/in/raktim-adak-a828a0238/", label: "User Name: Raktim" },
  { icon: "fa fa-github", href: "https://github.com/Raktim2003-ui", label: "Raktim" },
  { icon: "fa fa-instagram", href: "https://www.instagram.com/__raktim_09/", label: "@__raktim_09" },
  { icon: "fa fa-phone", href: "tel:+916294099566", label: "+91 6294099566" },
];

// Contact page displaying developer contact links alongside a decorative illustration
const Contact = () => {
  return (
    <div className="flex items-start justify-between px-[50px] py-5">
      <div className="font-varela flex w-[55vw] flex-col items-center py-5">
        <h3 className="text-[40px] font-bold text-dark-grey">Let's get in touch</h3>
        {contactItems.map(({ icon, href, label }) => (
          <React.Fragment key={href}>
            <i className={`${icon} mt-[30px] mb-5 text-[48px] text-dark-grey`}></i>
            <a className="text-black no-underline hover:underline" href={href}>
              {label}
            </a>
          </React.Fragment>
        ))}
      </div>
      <div>
        <img
          src={developerPng}
          alt="Profile"
          className="mt-[15px] mr-[150px] h-[90vh] hover:animate-pic-bounce"
        />
      </div>
    </div>
  );
};

export default Contact;

/* === OLD CODE (normal CSS version) ===
import React from "react";
import developerPng from "./images/developer-png.png";

const Contact = () => {
  return (
    <div className="contactUs-main-container">
      <div className="contactUs-left-para">
        <h3>Let's get in touch</h3>
        <i class="fa fa-envelope"></i>
        <a class="mail-links" href="mailto:raktimadak2003@gmail.com">
          raktimadak2003@gmail.com
        </a>

        <i class="fa fa-linkedin"></i>
        <a class="mail-links" href="https://www.linkedin.com/in/raktim-adak-a828a0238/">
          User Name: Raktim
        </a>

        <i class="fa fa-github"></i>
        <a class="mail-links" href="https://github.com/Raktim2003-ui">
          Raktim
        </a>

        <i class="fa fa-instagram"></i>
        <a class="mail-links" href="https://www.instagram.com/__raktim_09/">
          @__raktim_09
        </a>

        <i class="fa fa-phone"></i>
        <a class="mail-links" href="tel:+916294099566">
          +91 6294099566
        </a>
      </div>
      <div className="contactUs-pic">
        <img src={developerPng} alt="Profile"/>
      </div>
    </div>
  );
};

export default Contact;
=== END OLD CODE === */
