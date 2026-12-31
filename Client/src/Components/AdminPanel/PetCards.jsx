import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';
import {
  adminCardCls,
  btnPrimaryCls,
  btnDangerCls,
  AdminModal,
  InfoRow,
} from './AdminUI';

const MAX_JUSTIFICATION = 40;

// Admin card used in PostingPets and ApprovedRequests to approve or delete a pet listing
const PetCards = (props) => {
  const [showJustificationPopup, setShowJustificationPopup] = useState(false);
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setshowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const { user } = useAuthContext();

  const { pet } = props;

  // Shortens long justification text inside the card with an ellipsis
  const truncateText = (text, maxLength) =>
    text.length <= maxLength ? text : text.substring(0, maxLength) + '...';

  // Formats the updatedAt timestamp as a relative time string (e.g., "2 days ago")
  const formatTimeAgo = (updatedAt) =>
    formatDistanceToNow(new Date(updatedAt), { addSuffix: true });

  // Approves a pending pet submission by setting its status to "Approved"
  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${pet._id}`, {
        method: 'PUT',
        body: JSON.stringify({ status: 'Approved' }),
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${user.token}`,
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
      const deleteResponses = await fetch(
        `${import.meta.env.VITE_API_URL}/form/delete/many/${pet._id}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );
      if (!deleteResponses.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
      // Proceed to delete the pet post even if no forms existed
    } finally {
      handleReject();
    }
  };

  // Deletes the pet post (and its image on the server) via DELETE /delete/:id
  const handleReject = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/delete/${pet._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` },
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
    <article className={adminCardCls}>
      <div className="relative bg-mint">
        <img
          className="block aspect-[4/3] w-full object-cover"
          src={`${import.meta.env.VITE_API_URL}/images/${pet.filename}`}
          alt={pet.name}
        />
        <span className="absolute top-3 left-3 rounded-full bg-gold-badge px-3 py-1 text-xs font-bold text-teal-ink shadow-xs">
          {pet.type}
        </span>
        <span className="absolute right-3 bottom-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-[2px]">
          {formatTimeAgo(pet.updatedAt)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <h2 className="font-bricolage m-0 text-xl font-bold text-teal-brand [overflow-wrap:anywhere]">
          {pet.name}
        </h2>

        <div className="space-y-1.5">
          <InfoRow icon="fa-birthday-cake" label="Age" value={pet.age} />
          <InfoRow icon="fa-map-marker" label="Location" value={pet.area} />
          <InfoRow icon="fa-envelope" label="Owner Email" value={pet.email} />
          <InfoRow icon="fa-phone" label="Owner Phone" value={pet.phone} />
        </div>

        <div className="mt-1 rounded-xl bg-slate-50 px-3 py-2 text-[13px] leading-snug text-slate-600">
          <span className="font-semibold text-slate-900">Justification: </span>
          {truncateText(pet.justification, MAX_JUSTIFICATION)}{' '}
          {pet.justification.length > MAX_JUSTIFICATION && (
            <button
              type="button"
              onClick={() => setShowJustificationPopup(!showJustificationPopup)}
              className="cursor-pointer border-0 bg-transparent p-0 font-bold text-teal-brand hover:underline"
            >
              Read More
            </button>
          )}
        </div>

        <div className="mt-auto flex gap-2.5 pt-2">
          <button
            type="button"
            className={btnDangerCls}
            onClick={deleteFormsAdoptedPet}
            disabled={isDeleting || isApproving}
          >
            <i className="fa fa-trash"></i>
            <span>{isDeleting ? 'Deleting' : props.deleteBtnText}</span>
          </button>
          {props.approveBtn && (
            <button
              type="button"
              className={btnPrimaryCls}
              disabled={isDeleting || isApproving}
              onClick={handleApprove}
            >
              <i className="fa fa-check"></i>
              <span>{isApproving ? 'Approving' : 'Approve'}</span>
            </button>
          )}
        </div>
      </div>

      {showJustificationPopup && (
        <AdminModal
          title={`${pet.name} — Justification`}
          onClose={() => setShowJustificationPopup(false)}
        >
          <p className="m-0">{pet.justification}</p>
        </AdminModal>
      )}

      {showErrorPopup && (
        <AdminModal title="Connection Error" onClose={() => setShowErrorPopup(false)}>
          <p className="m-0">Oops!... Connection Error</p>
        </AdminModal>
      )}

      {showApproved && (
        <AdminModal
          title="Approval Successful"
          onClose={() => {
            setShowApproved(false);
            props.updateCards();
          }}
        >
          <p className="mt-0">Approval Successful...</p>
          <p className="mb-0">
            Please contact the customer at{' '}
            <a className="font-semibold text-teal-brand" href={`mailto:${pet.email}`}>
              {pet.email}
            </a>{' '}
            or{' '}
            <a className="font-semibold text-teal-brand" href={`tel:${pet.phone}`}>
              {pet.phone}
            </a>{' '}
            to arrange the transfer of the pet from the owner&apos;s home to our adoption center.
          </p>
        </AdminModal>
      )}

      {showDeletedSuccess && (
        <AdminModal
          title="Deleted Successfully"
          onClose={() => {
            setshowDeletedSuccess(false);
            props.updateCards();
          }}
        >
          <p className="m-0">Deleted Successfully from Database...</p>
        </AdminModal>
      )}
    </article>
  );
};

export default PetCards;
