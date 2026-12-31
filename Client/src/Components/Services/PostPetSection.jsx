import React, { useState, useEffect } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";
// Old CSS import (replaced by Tailwind CSS):
// import "./PostPetSection.css";

// Default blank form values used initially and after successful submission
const emptyPet = { name: "", age: "", area: "", type: "None", justification: "", phone: "" };

// Shared Tailwind styling for form labels and inputs
const labelCls = "flex flex-col gap-[6px] text-left font-semibold";
const fieldCls =
  "m-0 w-full rounded-[12px] border-[1.5px] border-teal-border bg-white px-[14px] py-3 font-normal text-inherit focus:border-teal-brand focus:outline-[3px] focus:outline-offset-[1px] focus:outline-gold-badge";
const submitBtnCls =
  "font-nunito-sans mt-6 w-full cursor-pointer rounded-[50px] border-0 bg-teal-brand p-[14px] text-[1.05rem] font-bold text-white hover:bg-teal-hover disabled:cursor-wait disabled:opacity-60";

// Form tab inside Services allowing users to submit a pet listing with photo for admin approval
const PostPetSection = () => {
  const { user } = useAuthContext();
  const [pet, setPet] = useState(emptyPet);
  const [picture, setPicture] = useState(null);
  const [preview, setPreview] = useState("");
  const [error, setError] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Generates a temporary local preview URL for the selected photo and cleans it up on change/unmount
  useEffect(() => {
    if (!picture) {
      setPreview("");
      return;
    }
    const url = URL.createObjectURL(picture);
    setPreview(url);
    return () => URL.revokeObjectURL(url);
  }, [picture]);

  // Helper returning an onChange handler for any single field of the pet form state
  const update = (key) => (e) => setPet({ ...pet, [key]: e.target.value });

  // Validates form fields and photo, then uploads multipart FormData to POST /services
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
    <section className="font-nunito-sans mx-auto mb-10 box-border w-full max-w-[640px] text-teal-ink">
      <header className="mb-6 text-center">
        <h2 className="font-bricolage mt-0 mb-2 text-[clamp(1.8rem,6vw,2.6rem)] font-bold text-teal-brand">
          Post a pet for adoption
        </h2>
        <p>A clear photo and an honest story help your pet find the right home.</p>
      </header>

      <form
        className="rounded-[28px] bg-white p-[clamp(18px,5vw,36px)]"
        onSubmit={handleSubmit}
        noValidate
      >
        <label className="relative mx-auto mb-7 grid h-[180px] w-[180px] cursor-pointer place-items-center overflow-hidden rounded-full border-[3px] border-dashed border-gold-badge bg-[#fff8ec] p-0 text-center focus-within:outline-[3px] focus-within:outline-offset-[3px] focus-within:outline-teal-brand">
          {preview ? (
            <img src={preview} alt="Your pet" className="h-full w-full object-cover" />
          ) : (
            <span className="p-5 font-bold">Add a photo of your pet</span>
          )}
          <input
            type="file"
            accept="image/*"
            className="absolute inset-0 cursor-pointer opacity-0"
            onChange={(e) => setPicture(e.target.files[0] || null)}
          />
        </label>

        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <label className={labelCls}>
            Pet name
            <input className={fieldCls} value={pet.name} onChange={update("name")} />
          </label>
          <label className={labelCls}>
            Pet age
            <input
              className={fieldCls}
              value={pet.age}
              onChange={update("age")}
              placeholder="e.g. 2 years"
            />
          </label>
          <label className={labelCls}>
            Type
            <select className={fieldCls} value={pet.type} onChange={update("type")}>
              <option value="None">Choose a type</option>
              {["Dog", "Cat", "Rabbit", "Bird", "Fish", "Other"].map((t) => (
                <option key={t} value={t}>{t}</option>
              ))}
            </select>
          </label>
          <label className={labelCls}>
            Location
            <input className={fieldCls} value={pet.area} onChange={update("area")} />
          </label>
          <label className={`${labelCls} col-span-full`}>
            Why are you rehoming this pet?
            <textarea
              rows="4"
              className={`${fieldCls} resize-y`}
              value={pet.justification}
              onChange={update("justification")}
            />
          </label>
        </div>

        <h3 className="mt-7 mb-3 text-[1.1rem] font-bold">Your contact details</h3>
        <div className="grid grid-cols-[repeat(auto-fit,minmax(220px,1fr))] gap-4">
          <label className={labelCls}>
            Email
            <input
              type="email"
              value={user.email}
              readOnly
              className={`${fieldCls} !bg-[#eef3f2] !text-teal-muted`}
            />
          </label>
          <label className={labelCls}>
            Phone number
            <input
              type="tel"
              inputMode="numeric"
              className={fieldCls}
              value={pet.phone}
              onChange={(e) =>
                setPet({ ...pet, phone: e.target.value.replace(/\D/g, "").slice(0, 10) })
              }
            />
          </label>
        </div>

        {error && (
          <p className="mt-4 mb-0 font-bold text-[#a3271c]" role="alert">
            {error}
          </p>
        )}

        <button type="submit" className={submitBtnCls} disabled={isSubmitting}>
          {isSubmitting ? "Posting..." : "Post pet"}
        </button>
      </form>

      {showPopup && (
        <div className="fixed inset-0 z-[1000] grid place-items-center bg-[rgba(20,45,40,0.6)] p-5">
          <div
            role="dialog"
            aria-label="Pet posted"
            className="max-w-[360px] rounded-[20px] bg-white p-7 text-center font-bold"
          >
            <p>Pet posted. We’ll get in touch with you soon.</p>
            <button type="button" className={submitBtnCls} onClick={() => setShowPopup(false)}>
              Close
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default PostPetSection;

/* === OLD CODE (normal CSS version) ===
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
=== END OLD CODE === */
