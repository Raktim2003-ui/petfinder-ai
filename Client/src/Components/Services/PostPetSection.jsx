import React, { useState, useEffect } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";
import "./PostPetSection.css";

const emptyPet = { name: "", age: "", area: "", type: "None", justification: "", phone: "" };

const PostPetSection = () => {
  const { user } = useAuthContext();
  const [pet, setPet] = useState(emptyPet);
  const [picture, setPicture] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Show the chosen photo, and free the old preview from memory
  useEffect(() => {
    if (!picture) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(picture);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [picture]);

  const update = (key) => (e) => setPet({ ...pet, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;

    const missing = Object.values(pet).some((v) => !v.trim()) || pet.type === "None";
    if (missing || !picture) {
      setError("Fill in every field and add a photo.");
      return;
    }
    if (pet.phone.length !== 10) {
      setError("Enter a 10-digit phone number.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    const formData = new FormData();
    Object.entries(pet).forEach(([key, value]) => formData.append(key, value));
    formData.append("email", user.email);
    formData.append("picture", picture);

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/services`, {
        method: "POST",
        headers: { Authorization: `Bearer ${user.token}` },
        body: formData,
      });
      if (!response.ok) throw new Error("Network response was not ok");

      setPet(emptyPet);
      setPicture(null);
      form.reset();
      setShowPopup(true);
    } catch (err) {
      console.error("Error submitting form:", err);
      setError("Your pet wasn’t posted. Check your connection and try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="pp">
      <header className="pp-header">
        <h2>Post a pet for adoption</h2>
        <p>A clear photo and an honest story help your pet find the right home.</p>
      </header>

      <form className="pp-form" onSubmit={handleSubmit} noValidate>
        <label className="pp-photo">
          {preview ? <img src={preview} alt="Your pet" /> : <span>Add a photo of your pet</span>}
          <input type="file" accept="image/*" onChange={(e) => setPicture(e.target.files[0] || null)} />
        </label>

        <div className="pp-grid">
          <label>Pet name<input value={pet.name} onChange={update("name")} /></label>
          <label>Pet age<input value={pet.age} onChange={update("age")} placeholder="e.g. 2 years" /></label>
          <label>Type
            <select value={pet.type} onChange={update("type")}>
              <option value="None">Choose a type</option>
              {["Dog", "Cat", "Rabbit", "Bird", "Fish", "Other"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label>Location<input value={pet.area} onChange={update("area")} /></label>
          <label className="pp-wide">Why are you rehoming this pet?
            <textarea rows="4" value={pet.justification} onChange={update("justification")} />
          </label>
        </div>

        <h3>Your contact details</h3>
        <div className="pp-grid">
          <label>Email<input type="email" value={user.email} readOnly /></label>
          <label>Phone number
            <input
              type="tel"
              inputMode="numeric"
              value={pet.phone}
              onChange={(e) => setPet({ ...pet, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })}
            />
          </label>
        </div>

        {error && <p className="pp-error" role="alert">{error}</p>}

        <button type="submit" className="pp-submit" disabled={isSubmitting}>
          {isSubmitting ? "Posting..." : "Post pet"}
        </button>
      </form>

      {showPopup && (
        <div className="pp-popup">
          <div role="dialog" aria-label="Pet posted">
            <p>Pet posted. We’ll get in touch with you soon.</p>
            <button type="button" className="pp-submit" onClick={() => setShowPopup(false)}>Close</button>
          </div>
        </div>
      )}
    </section>
  );
};

export default PostPetSection;