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