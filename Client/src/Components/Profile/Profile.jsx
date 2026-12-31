import React, { useState } from 'react';
import { useAuthContext } from '../../hooks/UseAuthContext';

// User profile page allowing the signed-in user to view and edit their name and email
const Profile = () => {
  const { user, dispatch } = useAuthContext();
  const [isEditing, setIsEditing] = useState(false);
  const [editValues, setEditValues] = useState({ name: user.userName, email: user.email });
  const [tempValues, setTempValues] = useState({ name: user.userName, email: user.email });
  const [errors, setErrors] = useState([]);
  const [succMessage, setSuccMessage] = useState("");

  // Updates draft profile input values while editing without changing saved values yet
  const handleChange = (e) => {
    setTempValues({ ...tempValues, [e.target.name]: e.target.value });
  };

  // Sends updated name/email to the backend and syncs AuthContext + localStorage on success
  const handleSave = async () => {
    setErrors([]);
    setSuccMessage("");

    const newEmail = tempValues.email.toLowerCase();

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/update`, {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${user.token}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: tempValues.name,
          email: user.email,
          newEmail: newEmail,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors([data.error]);
        setIsEditing(false);
      } else {
        setSuccMessage("Updated Successfully");
        setEditValues({ name: data.updatedUser.name, email: data.updatedUser.email });
        setIsEditing(false);

        dispatch({
          type: 'LOGIN',
          payload: { ...user, userName: data.updatedUser.name, email: data.updatedUser.email },
        });

        localStorage.setItem(
          'user',
          JSON.stringify({ ...user, userName: data.updatedUser.name, email: data.updatedUser.email })
        );
      }
    } catch (err) {
      setErrors(['Failed to update profile.']);
    }
  };

  // Switches the profile card into edit mode using the currently saved values
  const handleEditClick = () => {
    setTempValues(editValues);
    setIsEditing(true);
    setSuccMessage("");
  };

  return (
    <div className="mx-auto my-[18vh] max-w-[600px] rounded-[8px] bg-dark-grey p-5 text-white">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="w-1/2 text-[1.5em] font-bold">Profile</h2>
        {!isEditing ? (
          <button
            className="cursor-pointer rounded-[5px] border-0 bg-brand-orange px-[10px] py-[5px] text-[14px] text-white hover:bg-hover-orange"
            onClick={handleEditClick}
          >
            Edit
          </button>
        ) : (
          <button
            className="cursor-pointer rounded-[5px] border-0 bg-brand-orange px-[10px] py-[5px] text-[14px] text-white hover:bg-hover-orange"
            onClick={handleSave}
          >
            Save
          </button>
        )}
      </div>

      <div className="flex flex-col gap-[15px]">
        <div className="flex items-center justify-between gap-[10px]">
          <label className="font-bold text-text-grey">Name:</label>
          {isEditing ? (
            <input
              type="text"
              name="name"
              value={tempValues.name}
              onChange={handleChange}
              className="max-w-[490px] grow rounded-[5px] border border-text-grey bg-white p-[5px] text-black"
            />
          ) : (
            <span className="flex h-[27px] max-w-[490px] grow items-center text-white">
              {editValues.name}
            </span>
          )}
        </div>
        <div className="flex items-center justify-between gap-[10px]">
          <label className="font-bold text-text-grey">Email:</label>
          {isEditing ? (
            <input
              type="email"
              name="email"
              value={tempValues.email}
              onChange={handleChange}
              className="max-w-[490px] grow rounded-[5px] border border-text-grey bg-white p-[5px] text-black"
            />
          ) : (
            <span className="flex h-[27px] max-w-[490px] grow items-center text-white">
              {editValues.email}
            </span>
          )}
        </div>
      </div>

      <br />
      <div>
        <p>
          If you want to change your password, please log out and then use the "Forgot Password" feature.
        </p>
      </div>

      {succMessage.length > 0 && (
        <div className="fixed right-5 bottom-5 z-[1000] flex max-h-[200px] flex-col-reverse overflow-hidden">
          <div className="mb-[10px] animate-fade-in-out rounded-[5px] bg-brand-orange p-[10px] text-white opacity-0 shadow-[0_2px_5px_rgba(0,0,0,0.3)] [transform:translateY(20px)]">
            {succMessage}
          </div>
        </div>
      )}

      {errors.length > 0 && (
        <div className="fixed right-5 bottom-5 z-[1000] flex max-h-[200px] flex-col-reverse overflow-hidden">
          {errors.map((error, index) => (
            <div
              key={index}
              className="mb-[10px] animate-fade-in-out rounded-[5px] bg-[red] p-[10px] text-white opacity-0 shadow-[0_2px_5px_rgba(0,0,0,0.3)] [transform:translateY(20px)]"
            >
              {error}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Profile;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react';
import { useAuthContext } from '../../hooks/UseAuthContext';

const Profile = () => {
    const { user, dispatch } = useAuthContext();
    const [isEditing, setIsEditing] = useState(false);
    const [editValues, setEditValues] = useState({ name: user.userName, email: user.email });
    const [tempValues, setTempValues] = useState({ name: user.userName, email: user.email });
    const [errors, setErrors] = useState([]);
    const [succMessage, setSuccMessage] = useState("");

    const handleChange = (e) => {
        setTempValues({ ...tempValues, [e.target.name]: e.target.value });
    };

    const handleSave = async () => {
        setErrors([]);
        setSuccMessage("");

        const newEmail = tempValues.email.toLowerCase();

        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/update`, {
                method: 'PUT',
                headers: {
                    'Authorization': `Bearer ${user.token}`,
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: tempValues.name,
                    email: user.email,
                    newEmail: newEmail,
                }),
            });

            const data = await response.json();

            if (!response.ok) {
                setErrors([data.error]);
                setIsEditing(false);
            } else {
                setSuccMessage("Updated Successfully");
                setEditValues({ name: data.updatedUser.name, email: data.updatedUser.email });
                setIsEditing(false);

                dispatch({ type: 'LOGIN', payload: { ...user, userName: data.updatedUser.name, email: data.updatedUser.email } });

                localStorage.setItem('user', JSON.stringify({ ...user, userName: data.updatedUser.name, email: data.updatedUser.email }));
            }
        } catch (err) {
            setErrors(['Failed to update profile.']);
        }
    };

    const handleEditClick = () => {
        setTempValues(editValues);
        setIsEditing(true);
        setSuccMessage("");
    };

    return (
        <div className="profile-container">
            <div className="profile-header">
                <h2>Profile</h2>
                {!isEditing ? (
                    <button className="edit-btn" onClick={handleEditClick}>Edit</button>
                ) : (
                    <button className="edit-btn" onClick={handleSave}>Save</button>
                )}
            </div>
            <div className="profile-info">
                <div className="profile-item">
                    <label className="profile-label">Name:</label>
                    {isEditing ? (
                        <input
                            type="text"
                            name="name"
                            value={tempValues.name}
                            onChange={handleChange}
                            className="edit-input"
                        />
                    ) : (
                        <span className="profile-value">{editValues.name}</span>
                    )}
                </div>
                <div className="profile-item">
                    <label className="profile-label">Email:</label>
                    {isEditing ? (
                        <input
                            type="email"
                            name="email"
                            value={tempValues.email}
                            onChange={handleChange}
                            className="edit-input"
                        />
                    ) : (
                        <span className="profile-value">{editValues.email}</span>
                    )}
                </div>
            </div>
            <br />
            <div className="password-reset-info">
                <p>If you want to change your password, please log out and then use the "Forgot Password" feature.</p>
            </div>


            {succMessage.length > 0 && (
                <div className="profile-errors-container">
                    <div className="profile-error profile-Succ-msg">
                        {succMessage}
                    </div>
                </div>
            )}

            {errors.length > 0 && (
                <div className="profile-errors-container">
                    {errors.map((error, index) => (
                        <div key={index} className="profile-error">
                            {error}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default Profile;
=== END OLD CODE === */
