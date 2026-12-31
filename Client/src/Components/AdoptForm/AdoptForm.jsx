/*
  AdoptForm: the application a user fills in to adopt one pet.

  HOW IT WORKS
  1. PetsViewer opens this form in a popup when "Show interest" is clicked.
     It passes two props: `pet` (the chosen pet) and `closeForm` (closes the popup).
  2. The user fills in the fields. Each value is kept in the `form` state.
  3. On Submit, handleSubmit checks the fields and sends them to POST /form/save.
  4. A success or error message is shown.
*/
import React, { useState } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";

// Starting (empty) values, also used to clear the form after submitting
const emptyForm = {
  phoneNo: "",
  livingSituation: "",
  previousExperience: "",
  familyComposition: "",
};

// Text fields: [state key, label shown to the user]
const questions = [
  ["livingSituation", "Where will the pet live?"],
  ["previousExperience", "Previous pet experience"],
  ["familyComposition", "Any other pets?"],
];

// Shared Tailwind classes
const labelCls = "flex flex-col gap-1.5 text-left font-bold";
const inputCls =
  "box-border w-full rounded-xl border border-solid border-[#b9d3cc] bg-white px-3.5 py-3 font-normal focus:outline-2 focus:outline-[#f2a93b]";
const buttonCls =
  "cursor-pointer rounded-full border-0 bg-[#14544c] px-5 py-3 font-bold text-white hover:bg-[#0e3f39] disabled:cursor-wait disabled:opacity-60";

function AdoptForm({ pet, closeForm }) {
  const { user } = useAuthContext(); // logged-in user: email and token
  const [form, setForm] = useState(emptyForm); // what the user typed
  const [error, setError] = useState(""); // message shown above the button
  const [isSubmitting, setIsSubmitting] = useState(false); // true while sending
  const [isSent, setIsSent] = useState(false); // true after success

  // Saves each keystroke. Phone number keeps digits only, maximum 10.
  const handleChange = (e) => {
    const { name, value } = e.target;
    const cleaned = name === "phoneNo" ? value.replace(/\D/g, "").slice(0, 10) : value;
    setForm({ ...form, [name]: cleaned });
  };

  // Runs on Submit: validate, send to the server, show the result
  const handleSubmit = async (e) => {
    e.preventDefault(); // stop the page from reloading

    // 1. Check the fields
    if (Object.values(form).some((value) => !value.trim())) {
      setError("Please fill out all fields.");
      return;
    }
    if (form.phoneNo.length !== 10) {
      setError("Enter a 10-digit phone number.");
      return;
    }

    setError("");
    setIsSubmitting(true);

    // 2. Send the application
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/save`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${user.token}`,
        },
        body: JSON.stringify({ ...form, email: user.email, petId: pet._id }),
      });
      if (!response.ok) throw new Error("Request failed");

      // 3. Success: clear the form and show the message
      setForm(emptyForm);
      setIsSent(true);
    } catch (err) {
      console.error(err);
      setError("Your application wasn’t sent. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success screen
  if (isSent) {
    return (
      <div className="w-[min(440px,70vw)] p-4 text-center">
        <h2 className="mb-3 text-2xl font-bold text-[#14544c]">Application sent</h2>
        <p className="mb-5">We’ll contact you soon about {pet.name}.</p>
        <button type="button" className={buttonCls} onClick={closeForm}>Done</button>
      </div>
    );
  }

  // Form screen (scrolls if it is taller than the window)
  return (
    <div className="max-h-[75vh] w-[min(440px,70vw)] overflow-y-auto p-1 text-[#1d2b29]">
      {/* Summary of the chosen pet */}
      <div className="mb-5 flex items-center gap-4 rounded-2xl bg-[#e6f2ee] p-3">
        <img
          className="h-20 w-20 shrink-0 rounded-full border-4 border-solid border-[#f2a93b] object-cover"
          src={`${import.meta.env.VITE_API_URL}/images/${pet.filename}`}
          alt={pet.name}
        />
        <div className="text-left">
          <h2 className="text-xl font-bold text-[#14544c]">Adopt {pet.name}</h2>
          <p className="text-sm"><b>Type:</b> {pet.type}</p>
          <p className="text-sm"><b>Age:</b> {pet.age}</p>
          <p className="text-sm"><b>Location:</b> {pet.area}</p>
        </div>
      </div>

      <form className="flex flex-col gap-4" onSubmit={handleSubmit} noValidate>
        <label className={labelCls}>
          Email
          <input type="email" value={user.email} readOnly className={inputCls} />
        </label>

        <label className={labelCls}>
          Phone number
          <input type="tel" inputMode="numeric" name="phoneNo" value={form.phoneNo} onChange={handleChange} className={inputCls} />
        </label>

        {/* The three text questions, created from the list above */}
        {questions.map(([key, label]) => (
          <label key={key} className={labelCls}>
            {label}
            <input name={key} value={form[key]} onChange={handleChange} className={inputCls} />
          </label>
        ))}

        {error && <p role="alert" className="font-bold text-[#a3271c]">{error}</p>}

        <button type="submit" className={buttonCls} disabled={isSubmitting}>
          {isSubmitting ? "Submitting..." : "Submit application"}
        </button>
      </form>
    </div>
  );
}

export default AdoptForm;