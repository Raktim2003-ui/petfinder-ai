import React from "react";
import girlHoldingADog from "./images/girlHoldingADog.png";
import homepageDog from "./images/homepageDog.png";
import footPrint from "./images/footPrint.png";
import { Link } from "react-router-dom";

// Hero section on the home page with headline, intro description, CTA button, and main illustration
const HomeLandingContainer = (props) => {
  // Scrolls the browser window back to the top when navigating to the pets page
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };

  return (
    <div className="flex w-screen items-center justify-between px-[50px] pt-5 pb-[70px]">
      <div className="flex w-[60vw] flex-col justify-center">
        <div>
          <div className="font-preah text-[70px] font-bold leading-[1.2]">
            <div className="flex items-end justify-start">
              <p>Your Pets </p>
              <img className="ml-[10px] w-[80px]" src={homepageDog} alt="Dog sitting" />
            </div>
            Are Our
            <br />
            Priority
          </div>
          <p className="my-5 text-[18px] text-[grey]">{props.description}</p>
        </div>
        <div>
          <Link
            to="/pets"
            onClick={scrollToTop}
            className="font-preah flex h-[42px] w-[145px] cursor-pointer items-center justify-center rounded-[20px] border-2 border-brand-orange bg-brand-orange text-[15px] font-bold text-white no-underline shadow-[1.5px_1.5px_3px_var(--color-brand-orange)] transition-all duration-300 ease-in-out hover:border-hover-orange hover:bg-hover-orange hover:text-white"
          >
            <span>Adopt a Pet</span>
            <img className="ml-[7px] w-[15px]" src={footPrint} alt="footprint" />
          </Link>
        </div>
      </div>
      <div className="flex w-[35vw] items-center justify-center pl-10">
        <img src={girlHoldingADog} alt="Girl holding a Dog" />
      </div>
    </div>
  );
};

export default HomeLandingContainer;

/* === OLD CODE (normal CSS version) ===
import React from "react";
import girlHoldingADog from "./images/girlHoldingADog.png";
import homepageDog from "./images/homepageDog.png";
import footPrint from "./images/footPrint.png";
import { Link } from "react-router-dom";

const HomeLandingContainer = (props) => {
  const scrollToTop = () => {
    window.scrollTo(0, 0);
  };
    return (
    <div className="home-container">
      <div className="homeContainer-left">
        <div>
          <div className="home-title">
            <div className="home-titlePlusPng">
              <p>Your Pets </p>
              <img src={homepageDog} alt="Dog sitting" />
            </div>
            Are Our
            <br />
            Priority
          </div>
          <p className="home-second-para">{props.description}</p>
        </div>
        <div className="adopt-btn">
          <Link to="/pets" className="Home-button" onClick={scrollToTop}>
            <span>Adopt a Pet</span>
            <img src={footPrint} alt="footprint" />
          </Link>
        </div>
      </div>
      <div className="homeContainer-right">
        <img src={girlHoldingADog} alt="Girl holding a Dog" />
      </div>
    </div>
  );
};

export default HomeLandingContainer;
=== END OLD CODE === */
