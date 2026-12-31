import React from "react";
import adoptPet from "./images/adoptPet.png";
import { Link } from "react-router-dom";
// Old CSS import (replaced by Tailwind CSS):
// import "./AdoptSection.css";

// Ordered list of steps displayed in the "How adoption works" section
const steps = [
  "Fill out an adoption application",
  "Meet potential pets in person",
  "Complete the necessary paperwork",
];

// Informational tab inside Services explaining the benefits, steps, and duties of adopting
const AdoptSection = () => (
  <section className="font-nunito-sans mx-auto mb-10 box-border w-full max-w-[640px] text-center text-teal-ink">
    <h2 className="font-bricolage mt-0 mb-2 text-[clamp(1.8rem,6vw,2.6rem)] font-bold text-teal-brand">
      Adopt a pet
    </h2>
    <p>Adopting a pet is a wonderful way to bring joy and companionship into your life.</p>
    <img
      src={adoptPet}
      alt="Happy pet"
      className="mx-auto my-6 block h-[220px] w-[350px] object-cover"
    />

    <div className="rounded-[28px] bg-white p-[clamp(18px,5vw,36px)] text-left leading-[1.6]">
      <h3 className="mt-0 mb-2 text-[1.15rem] font-bold text-teal-brand">Why adopt</h3>
      <ul className="m-0 list-disc pl-[22px] marker:font-bold marker:text-gold-marker">
        <li className="mb-2">Give a loving home to a pet in need</li>
        <li className="mb-2">Experience the unconditional love of a pet</li>
        <li className="mb-2">Create lasting memories and cherished moments</li>
      </ul>

      <h3 className="mt-6 mb-2 text-[1.15rem] font-bold text-teal-brand">How adoption works</h3>
      <ol className="m-0 list-decimal pl-[22px] marker:font-bold marker:text-gold-marker">
        {steps.map((step) => (
          <li key={step} className="mb-2">{step}</li>
        ))}
      </ol>

      <h3 className="mt-6 mb-2 text-[1.15rem] font-bold text-teal-brand">Your responsibilities</h3>
      <p>Feeding, grooming, regular exercise and medical care.</p>

      <Link
        to="/pets"
        className="mt-7 block rounded-[50px] bg-teal-brand p-[14px] text-center font-bold text-white no-underline hover:bg-teal-hover focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-gold-badge"
        onClick={() => window.scrollTo(0, 0)}
      >
        Find your perfect pet
      </Link>
    </div>
  </section>
);

export default AdoptSection;

/* === OLD CODE (normal CSS version) ===
import React from "react";
import adoptPet from "./images/adoptPet.png";
import { Link } from "react-router-dom";
import "./AdoptSection.css";

const steps = [
  "Fill out an adoption application",
  "Meet potential pets in person",
  "Complete the necessary paperwork",
];

const AdoptSection = () => (
  <section className="ad">
    <h2>Adopt a pet</h2>
    <p>Adopting a pet is a wonderful way to bring joy and companionship into your life.</p>
    <img src={adoptPet} alt="Happy pet" />

    <div className="ad-card">
      <h3>Why adopt</h3>
      <ul>
        <li>Give a loving home to a pet in need</li>
        <li>Experience the unconditional love of a pet</li>
        <li>Create lasting memories and cherished moments</li>
      </ul>

      <h3>How adoption works</h3>
      <ol>
        {steps.map((step) => <li key={step}>{step}</li>)}
      </ol>

      <h3>Your responsibilities</h3>
      <p>Feeding, grooming, regular exercise and medical care.</p>

      <Link to="/pets" className="ad-button" onClick={() => window.scrollTo(0, 0)}>
        Find your perfect pet
      </Link>
    </div>
  </section>
);

export default AdoptSection;
=== END OLD CODE === */
