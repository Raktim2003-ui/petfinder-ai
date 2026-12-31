import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';

// Shared Tailwind styles for admin card buttons and popup modals
const actionBtnCls =
  "font-varela my-[10px] min-w-[90px] cursor-pointer rounded-full border-0 bg-brand-orange px-[15px] py-2 text-[14px] text-white hover:bg-hover-orange";
const popupOverlayCls =
  "fixed top-0 left-0 z-[1000] flex h-full w-full items-center justify-center rounded-[5px] bg-black/50 shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const popupContentCls =
  "max-w-[80%] overflow-x-hidden overflow-y-auto rounded-[5px] bg-white p-5 [overflow-wrap:break-word] shadow-[0_0_10px_rgba(0,0,0,0.2)]";
const closeBtnCls =
  "mt-[10px] cursor-pointer border-0 bg-[#ff1900] px-[15px] py-2 text-white";

// Admin card used in PostingPets and ApprovedRequests to approve or delete a pet listing
const PetCards = (props) => {
  const [showJustificationPopup, setShowJustificationPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setshowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const { user } = useAuthContext();

  // Shortens long justification text inside the card with an ellipsis
  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  };

  const maxLength = 40;

  // Formats the updatedAt timestamp as a relative time string (e.g., "2 days ago")
  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  // Approves a pending pet submission by setting its status to "Approved"
  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${props.pet._id}`, {
        method: 'PUT',
        body: JSON.stringify({
          status: "Approved",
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
      setIsApproving(false);
    }
  };

  // Removes any adoption forms tied to this pet before deleting the pet listing itself
  const deleteFormsAdoptedPet = async () => {
    setIsDeleting(true);
    try {
      const deleteResponses = await fetch(`${import.meta.env.VITE_API_URL}/form/delete/many/${props.pet._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (!deleteResponses.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
    } finally {
      handleReject();
    }
  };

  // Deletes the pet post (and its image on the server) via DELETE /delete/:id
  const handleReject = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/delete/${props.pet._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });

      if (!response.ok) {
        setShowErrorPopup(true);
        throw new Error('Failed to delete pet');
      } else {
        setshowDeletedSuccess(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
      console.error('Error deleting pet:', err);
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="flex flex-wrap justify-center">
      <div className="m-[10px] flex w-[310px] flex-col overflow-hidden border border-brand-orange">
        <div className="min-w-[250px] max-w-[250px]">
          <img
            className="h-[180px] w-[310px] object-cover"
            src={`${import.meta.env.VITE_API_URL}/images/${props.pet.filename}`}
            alt={props.pet.name}
          />
        </div>
        <div className="px-[10px] py-[5px]">
          <h2 className="font-varela my-[5px] text-center font-bold text-brand-orange">
            {props.pet.name}
          </h2>
          <p className="font-varela text-brand-orange"><b>Type:</b> {props.pet.type}</p>
          <p className="font-varela text-brand-orange"><b>Age:</b> {props.pet.age}</p>
          <p className="font-varela text-brand-orange"><b>Location:</b> {props.pet.area}</p>
          <p className="font-varela text-brand-orange"><b>Owner Email:</b> {props.pet.email}</p>
          <p className="font-varela text-brand-orange"><b>Owner Phone:</b> {props.pet.phone}</p>
          <p className="font-varela text-brand-orange">
            <b>Justification:</b>
            <span>
              {truncateText(props.pet.justification, maxLength)}
              {props.pet.justification.length > maxLength && (
                <span
                  onClick={() => setShowJustificationPopup(!showJustificationPopup)}
                  className="cursor-pointer text-[medium] font-bold hover:opacity-80"
                >
                  Read More
                </span>
              )}
            </span>
          </p>
          <p className="font-varela text-brand-orange">{formatTimeAgo(props.pet.updatedAt)}</p>
        </div>

        <div className="flex justify-evenly">
          <button
            className={actionBtnCls}
            onClick={deleteFormsAdoptedPet}
            disabled={isDeleting || isApproving}
          >
            {isDeleting ? <p>Deleting</p> : props.deleteBtnText}
          </button>
          {props.approveBtn ? (
            <button
              className={actionBtnCls}
              disabled={isDeleting || isApproving}
              onClick={handleApprove}
            >
              {isApproving ? <p>Approving</p> : 'Approve'}
            </button>
          ) : (
            ''
          )}
        </div>

        {showJustificationPopup && (
          <div className={popupOverlayCls}>
            <div className={popupContentCls}>
              <h4>Justification:</h4>
              <p>{props.pet.justification}</p>
            </div>
            <button
              onClick={() => setShowJustificationPopup(!showJustificationPopup)}
              className={closeBtnCls}
            >
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}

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
              <p>Approval Successful...</p>
              <p>
                Please contact the customer at{' '}
                <a href={`mailto:${props.pet.email}`}>{props.pet.email}</a>{' '}
                or{' '}
                <a href={`tel:${props.pet.phone}`}>{props.pet.phone}</a>{' '}
                to arrange the transfer of the pet from the owner's home to our adoption center.
              </p>
            </div>
            <button
              onClick={() => {
                setShowApproved(!showApproved);
                props.updateCards();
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
              <p>Deleted Successfully from Database...</p>
            </div>
            <button
              onClick={() => {
                setshowDeletedSuccess(!showDeletedSuccess);
                props.updateCards();
              }}
              className={closeBtnCls}
            >
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default PetCards;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';

const PetCards = (props) => {
  const [showJustificationPopup, setShowJustificationPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setshowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const { user } = useAuthContext();

  const truncateText = (text, maxLength) => {
    if (text.length <= maxLength) {
      return text;
    }
    return text.substring(0, maxLength) + '...';
  };

  const maxLength = 40;

  const formatTimeAgo = (updatedAt) => {
    const date = new Date(updatedAt);
    return formatDistanceToNow(date, { addSuffix: true });
  };

  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${props.pet._id}`, {
        method: 'PUT',
        body: JSON.stringify({
          status: "Approved"
        }),
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${user.token}`
        }
      })

      if (!response.ok) {
        setShowErrorPopup(true);
      } else {
        setShowApproved(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
    } finally {
      setIsApproving(false);
    }
  }

  const deleteFormsAdoptedPet = async () => {
    setIsDeleting(true)
    try {
      const deleteResponses = await fetch(`${import.meta.env.VITE_API_URL}/form/delete/many/${props.pet._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (!deleteResponses.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
    } finally {
      handleReject();
    }
  }

  const handleReject = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/delete/${props.pet._id}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      })

      if (!response.ok) {
        setShowErrorPopup(true);
        throw new Error('Failed to delete pet');
      } else {
        setshowDeletedSuccess(true);
      }
    } catch (err) {
      setShowErrorPopup(true);
      console.error('Error deleting pet:', err);
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <div className='req-containter'>
      <div className='pet-view-card'>
        <div className='pet-card-pic'>
          <img src={`${import.meta.env.VITE_API_URL}/images/${props.pet.filename}`} alt={props.pet.name} />
        </div>
        <div className='pet-card-details'>
          <h2>{props.pet.name}</h2>
          <p><b>Type:</b> {props.pet.type}</p>
          <p><b>Age:</b> {props.pet.age}</p>
          <p><b>Location:</b> {props.pet.area}</p>
          <p><b>Owner Email:</b> {props.pet.email}</p>
          <p><b>Owner Phone:</b> {props.pet.phone}</p>
          <p>
            <b>Justification:</b>
            <span>
              {truncateText(props.pet.justification, maxLength)}
              {props.pet.justification.length > maxLength && (
                <span onClick={() => setShowJustificationPopup(!showJustificationPopup)} className='read-more-btn'>
                  Read More
                </span>
              )}
            </span>
          </p>
          <p>{formatTimeAgo(props.pet.updatedAt)}</p>
        </div>
        <div className='app-rej-btn'>
          <button onClick={deleteFormsAdoptedPet} disabled={isDeleting || isApproving}>{isDeleting ? (<p>Deleting</p>) : (props.deleteBtnText)}</button>
          {props.approveBtn ?
            <button disabled={isDeleting || isApproving} onClick={handleApprove}>{isApproving ? (<p>Approving</p>) : 'Approve'}</button>
            : ''
          }
        </div>
        {showJustificationPopup && (
          <div className='popup'>
            <div className='popup-content'>
              <h4>Justification:</h4>
              <p>{props.pet.justification}</p>
            </div>
            <button onClick={() => setShowJustificationPopup(!showJustificationPopup)} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}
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
              <p>Approval Successful...</p>
              <p>
                Please contact the customer at{' '}
                <a href={`mailto:${props.pet.email}`}>{props.pet.email}</a>{' '}
                or{' '}
                <a href={`tel:${props.pet.phone}`}>{props.pet.phone}</a>{' '}
                to arrange the transfer of the pet from the owner's home to our adoption center.
              </p>
            </div>
            <button onClick={() => {
              setShowApproved(!showApproved)
              props.updateCards()
            }} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

        {showDeletedSuccess && (
          <div className='popup'>
            <div className='popup-content'>
              <p>Deleted Successfully from Database...</p>
            </div>
            <button onClick={() => {
              setshowDeletedSuccess(!showDeletedSuccess)
              props.updateCards()
            }} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        )}

      </div>
    </div>
  );
};

export default PetCards;
=== END OLD CODE === */
