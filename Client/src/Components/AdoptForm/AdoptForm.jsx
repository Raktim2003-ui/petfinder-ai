import React, { useState } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";

// Shared Tailwind styles for AdoptForm inputs and labels
const labelCls = "font-varela mb-[3px] block font-bold text-brand-orange";
const inputCls = "w-full max-w-[500px] rounded-[5px] border border-[#ccc] p-[10px]";
const inputBoxCls = "mb-2 flex flex-col items-start";
const popupOverlayCls =
  "fixed top-0 left-0 z-[1000] flex h-full w-full items-center justify-center rounded-[5px] bg-black/50 shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const popupContentCls =
  "max-w-[80%] overflow-x-hidden overflow-y-auto rounded-[5px] bg-white p-5 [overflow-wrap:break-word] shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const closeBtnCls =
  "mt-[10px] cursor-pointer border-0 bg-[#ff1900] px-[15px] py-2 text-white";

// Adoption application modal form submitted by users who want to adopt a specific pet
function AdoptForm(props) {
  const { user } = useAuthContext();
  const [email, setEmail] = useState(user.email);
  const [phoneNo, setPhoneNo] = useState("");
  const [livingSituation, setLivingSituation] = useState("");
  const [previousExperience, setPreviousExperience] = useState("");
  const [familyComposition, setFamilyComposition] = useState("");
  const [formError, setFormError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [ErrPopup, setErrPopup] = useState(false);
  const [SuccPopup, setSuccPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Validates required fields and submits the adoption application to POST /form/save
  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError(false);

    if (
      !email ||
      !phoneNo ||
      !livingSituation ||
      !previousExperience ||
      !familyComposition
    ) {
      setFormError(true);
      return;
    }

    try {
      setIsSubmitting(true);

      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
        body: JSON.stringify({
          email,
          phoneNo,
          livingSituation,
          previousExperience,
          familyComposition,
          petId: props.pet._id,
        }),
      });

      if (!response.ok) {
        setErrPopup(true);
        return;
      } else {
        setSuccPopup(true);
      }
    } catch (err) {
      setErrPopup(true);
      console.error(err);
      return;
    } finally {
      setIsSubmitting(false);
    }

    setEmailError(false);
    setFormError(false);
    setEmail("");
    setPhoneNo("");
    setLivingSituation("");
    setPreviousExperience("");
    setFamilyComposition("");
  };

  return (
    <div className="p-[50px] text-center">
      <h2 className="font-varela mb-5 border-b-2 border-brand-orange pb-[10px] text-[32px] font-bold text-brand-orange">
        Pet Adoption Application
      </h2>
      <div className="flex flex-col">
        <div className="m-auto mb-[17px] flex h-[120px] w-[310px] flex-row justify-between border border-brand-orange">
          <div>
            <img
              className="h-[120px] w-[150px] object-cover"
              src={`${import.meta.env.VITE_API_URL}/images/${props.pet.filename}`}
              alt={props.pet.name}
            />
          </div>
          <div className="flex w-full flex-col justify-center px-[10px] py-[5px]">
            <h2 className="font-varela my-[5px] text-center font-bold text-brand-orange">
              {props.pet.name}
            </h2>
            <p className="font-varela text-brand-orange">
              <b>Type:</b> {props.pet.type}
            </p>
            <p className="font-varela text-brand-orange">
              <b>Age:</b> {props.pet.age}
            </p>
            <p className="font-varela text-brand-orange">
              <b>Location:</b> {props.pet.location}
            </p>
          </div>
        </div>

        <div>
          <form onSubmit={handleSubmit}>
            <div className={inputBoxCls}>
              <div className="flex w-full items-center justify-between">
                <label className={labelCls}>Email:</label>
                {emailError && (
                  <p className="font-varela mb-[5px] text-[14px] text-[rgb(231,58,58)]">
                    Please provide valid email address.
                  </p>
                )}
              </div>
              <input type="text" value={email} className={inputCls} />
            </div>

            <div className={inputBoxCls}>
              <label className={labelCls}>Phone No.</label>
              <input
                type="text"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className={inputBoxCls}>
              <label className={labelCls}>Pet Living Situation:</label>
              <input
                type="text"
                value={livingSituation}
                onChange={(e) => setLivingSituation(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className={inputBoxCls}>
              <label className={labelCls}>Previous Pet Experience:</label>
              <input
                type="text"
                value={previousExperience}
                onChange={(e) => setPreviousExperience(e.target.value)}
                className={inputCls}
              />
            </div>

            <div className={inputBoxCls}>
              <label className={labelCls}>Any Other Pets:</label>
              <input
                type="text"
                value={familyComposition}
                onChange={(e) => setFamilyComposition(e.target.value)}
                className={inputCls}
              />
            </div>

            {formError && (
              <p className="mb-[10px] text-[1rem] text-[#ff0000]">Please fill out all fields.</p>
            )}

            <button
              disabled={isSubmitting}
              type="submit"
              className="mb-5 inline-block cursor-pointer rounded-full border-0 bg-brand-orange px-4 py-[10px] font-bold text-white no-underline transition-all duration-500 hover:bg-hover-orange"
            >
              {isSubmitting ? 'Submitting' : 'Submit'}
            </button>

            {ErrPopup && (
              <div className={popupOverlayCls}>
                <div className={popupContentCls}>
                  <h4>Oops!... Connection Error.</h4>
                </div>
                <button onClick={() => setErrPopup(!ErrPopup)} className={closeBtnCls}>
                  Close <i className="fa fa-times ml-[5px]"></i>
                </button>
              </div>
            )}

            {SuccPopup && (
              <div className={popupOverlayCls}>
                <div className={popupContentCls}>
                  <h4>
                    Adoption Form of {props.pet.name} is Submitted; we'll get in touch with you soon for further process.
                  </h4>
                </div>
                <button
                  onClick={() => {
                    setSuccPopup(!SuccPopup);
                    props.closeForm();
                  }}
                  className={closeBtnCls}
                >
                  Close <i className="fa fa-times ml-[5px]"></i>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdoptForm;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from "react";
import { useAuthContext } from "../../hooks/UseAuthContext";

function AdoptForm(props) {
  const { user } = useAuthContext()
  const [email, setEmail] = useState(user.email);
  const [phoneNo, setPhoneNo] = useState("");
  const [livingSituation, setLivingSituation] = useState("");
  const [previousExperience, setPreviousExperience] = useState("");
  const [familyComposition, setFamilyComposition] = useState("");
  const [formError, setFormError] = useState(false);
  const [emailError, setEmailError] = useState(false);
  const [ErrPopup, setErrPopup] = useState(false);
  const [SuccPopup, setSuccPopup] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError(false);

    if (
      !email ||
      !phoneNo ||
      !livingSituation ||
      !previousExperience ||
      !familyComposition
    ) {
      setFormError(true);
      return;
    }

    try {

      setIsSubmitting(true)

      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/save`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        },
        body: JSON.stringify({
          email,
          phoneNo,
          livingSituation,
          previousExperience,
          familyComposition,
          petId: props.pet._id
        })
      })

      if (!response.ok) {
        setErrPopup(true)
        return;
      } else {
        setSuccPopup(true)
      }
    }
    catch (err) {
      setErrPopup(true)
      console.error(err);
      return;
    } finally {
      setIsSubmitting(false)

    }

    setEmailError(false);
    setFormError(false);
    setEmail("");
    setPhoneNo("");
    setLivingSituation("");
    setPreviousExperience("");
    setFamilyComposition("");
  };

  return (
    <div className="custom-adopt-form-container">
      <h2 className="custom-form-heading">Pet Adoption Application</h2>
      <div className="form-pet-container">
        <div className="pet-details">
          <div className="pet-pic">
            <img src={`${import.meta.env.VITE_API_URL}/images/${props.pet.filename}`} alt={props.pet.name} />
          </div>
          <div className="pet-info">
            <h2>{props.pet.name}</h2>
            <p>
              <b>Type:</b> {props.pet.type}
            </p>
            <p>
              <b>Age:</b> {props.pet.age}
            </p>
            <p>
              <b>Location:</b> {props.pet.location}
            </p>
          </div>
        </div>
        <div className="form-div">
          <form onSubmit={handleSubmit} className="custom-form">
            <div className="custom-input-box">
              <div className="email-not-valid">
                <label className="custom-label">Email:</label>
                {emailError && (
                  <p>
                    Please provide valid email address.
                  </p>
                )}
              </div>
              <input
                type="text"
                value={email}
                className="custom-input"
              />
            </div>
            <div className="custom-input-box">
              <label className="custom-label">Phone No.</label>
              <input
                type="text"
                value={phoneNo}
                onChange={(e) => setPhoneNo(e.target.value)}
                className="custom-input"
              />
            </div>
            <div className="custom-input-box">
              <label className="custom-label">Pet Living Situation:</label>
              <input
                type="text"
                value={livingSituation}
                onChange={(e) => setLivingSituation(e.target.value)}
                className="custom-input"
              />
            </div>
            <div className="custom-input-box">
              <label className="custom-label">Previous Pet Experience:</label>
              <input
                type="text"
                value={previousExperience}
                onChange={(e) => setPreviousExperience(e.target.value)}
                className="custom-input"
              />
            </div>
            <div className="custom-input-box">
              <label className="custom-label">Any Other Pets:</label>
              <input
                type="text"
                value={familyComposition}
                onChange={(e) => setFamilyComposition(e.target.value)}
                className="custom-input"
              />
            </div>
            {formError && (
              <p className="error-message">Please fill out all fields.</p>
            )}
            <button disabled={isSubmitting} type="submit" className="custom-cta-button custom-m-b">
              {isSubmitting ? 'Submitting' : 'Submit'}
            </button>
            {ErrPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h4>
                    Oops!... Connection Error.
                  </h4>
                </div>
                <button onClick={(e) => (setErrPopup(!ErrPopup))} className="close-btn">
                  Close <i className="fa fa-times"></i>
                </button>
              </div>
            )}
            {SuccPopup && (
              <div className="popup">
                <div className="popup-content">
                  <h4>
                    Adoption Form of {props.pet.name} is Submitted; we'll get in touch with you soon for further process.
                  </h4>
                </div>
                <button onClick={(e) => {
                  setSuccPopup(!SuccPopup);
                  props.closeForm();
                }} className="close-btn">
                  Close <i className="fa fa-times"></i>
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </div>
  );
}

export default AdoptForm;
=== END OLD CODE === */
