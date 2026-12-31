import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';

// Shared Tailwind styles for FormCard buttons and popup modals
const actionBtnCls =
  "font-varela my-[10px] min-w-[90px] cursor-pointer rounded-full border-0 bg-brand-orange px-[15px] py-2 text-[14px] text-white hover:bg-hover-orange";
const popupOverlayCls =
  "fixed top-0 left-0 z-[1000] flex h-full w-full items-center justify-center rounded-[5px] bg-black/50 shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const popupContentCls =
  "max-w-[80%] overflow-x-hidden overflow-y-auto rounded-[5px] bg-white p-5 [overflow-wrap:break-word] shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const closeBtnCls =
  "mt-[10px] cursor-pointer border-0 bg-[#ff1900] px-[15px] py-2 text-white";
const detailLineCls = "font-varela overflow-hidden text-ellipsis whitespace-nowrap text-brand-orange";

// Admin card representing a single adoption application form submitted for a pet
const FormCard = (props) => {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setShowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const { user } = useAuthContext();

  // Formats the updatedAt timestamp as a relative time string (e.g., "3 hours ago")
  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  // Approves an adopter's application, marking the pet status as "Adopted" with adopter contact info
  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${props.form.petId}`, {
        method: 'PUT',
        body: JSON.stringify({
          email: props.form.email,
          phone: props.form.phoneNo,
          status: "Adopted",
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`,
        },
      });

      if (!response.ok) {
        setShowErrorPopup(true);
      } else {
        setShowApproved(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
    } finally {
      deleteFormAdoptedPet();
    }
  };

  // Deletes all adoption forms for the pet once adoption approval completes
  const deleteFormAdoptedPet = async () => {
    try {
      const deleteResponse = await fetch(`${import.meta.env.VITE_API_URL}/form/delete/many/${props.form.petId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (!deleteResponse.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
    } finally {
      setIsApproving(false);
    }
  };

  // Rejects and deletes this single adoption application form
  const handleReject = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/reject/${props.form._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      if (!response.ok) {
        setShowErrorPopup(true);
        throw new Error('Failed to delete form');
      } else {
        setShowDeletedSuccess(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
      console.error('Error deleting form:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-wrap justify-center">
      <div className="m-[10px] flex w-[310px] flex-col overflow-hidden border border-brand-orange">
        <div className="overflow-hidden whitespace-normal px-[10px] py-[5px] text-ellipsis">
          <p className={detailLineCls}><b>Email: </b> {props.form.email}</p>
          <p className={detailLineCls}><b>Phone Number: </b> {props.form.phoneNo}</p>
          <p className={detailLineCls}><b>Living Situation: </b> {props.form.livingSituation}</p>
          <p className={detailLineCls}><b>Previous Pet Experience: </b> {props.form.previousExperience}</p>
          <p className={detailLineCls}><b>Having Other Pets? </b> {props.form.familyComposition}</p>
          <p className={detailLineCls}>{formatTimeAgo(props.form.updatedAt)}</p>
        </div>

        <div className="flex justify-evenly">
          <button
            className={actionBtnCls}
            onClick={handleReject}
            disabled={isDeleting || isApproving}
          >
            {isDeleting ? <p>Deleting</p> : props.deleteBtnText}
          </button>
          <button className={actionBtnCls} onClick={() => setShowDetailsPopup(true)}>
            View Full
          </button>
          {props.approveBtn ? (
            <button
              className={actionBtnCls}
              onClick={handleApprove}
              disabled={isDeleting || isApproving}
            >
              {isApproving ? <p>Approving</p> : 'Approve'}
            </button>
          ) : (
            ''
          )}
        </div>

        {showErrorPopup && (
          <div className={popupOverlayCls}>
            <div className={popupContentCls}>
              <p>Oops!... Connection Error</p>
            </div>
            <button onClick={() => setShowErrorPopup(!showErrorPopup)} className={closeBtnCls}>
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}

        {showApproved && (
          <div className={popupOverlayCls}>
            <div className={popupContentCls}>
              <p>Pet is Adopted Successfully...</p>
              <p>
                Please contact the Adopter at{' '}
                <a href={`mailto:${props.form.email}`}>{props.form.email}</a>{' '}
                or{' '}
                <a href={`tel:${props.form.phoneNo}`}>{props.form.phoneNo}</a>{' '}
                to arrange the transfer of the pet from our adoption center to their house.
              </p>
            </div>
            <button
              onClick={() => {
                props.updateCards();
                setShowApproved(!showApproved);
              }}
              className={closeBtnCls}
            >
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}

        {showDeletedSuccess && (
          <div className={popupOverlayCls}>
            <div className={popupContentCls}>
              <p>Request Rejected Successfully...</p>
            </div>
            <button
              onClick={() => {
                setShowDeletedSuccess(!showDeletedSuccess);
                props.updateCards();
              }}
              className={closeBtnCls}
            >
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}

        {showDetailsPopup && (
          <div className={popupOverlayCls}>
            <div className={popupContentCls}>
              <h2>{props.pet.name}</h2>
              <p><b>Email: </b> {props.form.email}</p>
              <p><b>Phone Number: </b> {props.form.phoneNo}</p>
              <p><b>Living Situation: </b> {props.form.livingSituation}</p>
              <p><b>Previous Pet Experience: </b> {props.form.previousExperience}</p>
              <p><b>Having Other Pets? </b> {props.form.familyComposition}</p>
              <p>{formatTimeAgo(props.form.updatedAt)}</p>
            </div>
            <button onClick={() => setShowDetailsPopup(false)} className={closeBtnCls}>
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default FormCard;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';

const FormCard = (props) => {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setShowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const { user } = useAuthContext();

  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${props.form.petId}`, {
        method: 'PUT',
        body: JSON.stringify({
          email: props.form.email,
          phone: props.form.phoneNo,
          status: "Adopted"
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        }
      });

      if (!response.ok) {
        setShowErrorPopup(true);
      } else {
        setShowApproved(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
    } finally {
      deleteFormAdoptedPet();
    }
  };

  const deleteFormAdoptedPet = async () => {
    try {
      const deleteResponse = await fetch(`${import.meta.env.VITE_API_URL}/form/delete/many/${props.form.petId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (!deleteResponse.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
    } finally {
      setIsApproving(false);
    }
  }


  const handleReject = async () => {
    setIsDeleting(true)
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/reject/${props.form._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })

      if (!response.ok) {
        setShowErrorPopup(true);
        throw new Error('Failed to delete form');
      } else {
        setShowDeletedSuccess(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
      console.error('Error deleting form:', err);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className='req-containter'>
      <div className='pet-view-card'>
        <div className='form-card-details'>
          <p><b>Email: </b> {props.form.email}</p>
          <p><b>Phone Number: </b> {props.form.phoneNo}</p>
          <p><b>Living Situation: </b> {props.form.livingSituation}</p>
          <p><b>Previous Pet Experience: </b> {props.form.previousExperience}</p>
          <p><b>Having Other Pets? </b> {props.form.familyComposition}</p>
          <p>{formatTimeAgo(props.form.updatedAt)}</p>
        </div>
        <div className='app-rej-btn'>
          <button onClick={handleReject} disabled={isDeleting || isApproving}>{isDeleting ? (<p>Deleting</p>) : (props.deleteBtnText)}</button>
          <button onClick={() => setShowDetailsPopup(true)}>View Full</button>
          {props.approveBtn ?
            <button onClick={handleApprove} disabled={isDeleting || isApproving} >{isApproving ? (<p>Approving</p>) : 'Approve'}</button>
            : ''
          }
        </div>
        {showErrorPopup && (
          <div className='popup'>
            <div className='popup-content'>
              <p>Oops!... Connection Error</p>
            </div>
            <button onClick={() => setShowErrorPopup(!showErrorPopup)} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}
        {showApproved && (
          <div className='popup'>
            <div className='popup-content'>
              <p>Pet is Adopted Successfully...</p>
              <p>
                Please contact the Adopter at{' '}
                <a href={`mailto:${props.form.email}`}>{props.form.email}</a>{' '}
                or{' '}
                <a href={`tel:${props.form.phoneNo}`}>{props.form.phoneNo}</a>{' '}
                to arrange the transfer of the pet from our adoption center to their house.
              </p>
            </div>
            <button onClick={() => {
              props.updateCards()
              setShowApproved(!showApproved)
            }} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showDeletedSuccess && (
          <div className='popup'>
            <div className='popup-content'>
              <p>Request Rejected Successfully...</p>
            </div>
            <button onClick={() => {
              setShowDeletedSuccess(!showDeletedSuccess)
              props.updateCards()
            }} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showDetailsPopup && (
          <div className='popup'>
            <div className='popup-content'>
              <h2>{props.pet.name}</h2>
              <p><b>Email: </b> {props.form.email}</p>
              <p><b>Phone Number: </b> {props.form.phoneNo}</p>
              <p><b>Living Situation: </b> {props.form.livingSituation}</p>
              <p><b>Previous Pet Experience: </b> {props.form.previousExperience}</p>
              <p><b>Having Other Pets? </b> {props.form.familyComposition}</p>
              <p>{formatTimeAgo(props.form.updatedAt)}</p>
            </div>
            <button onClick={() => setShowDetailsPopup(false)} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default FormCard;
=== END OLD CODE === */
