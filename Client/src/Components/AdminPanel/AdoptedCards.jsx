import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';
import { adminCardCls, btnDangerCls, AdminModal, InfoRow } from './AdminUI';

// Admin card displaying a completed adoption record with option to delete history
const AdoptedCards = (props) => {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setshowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const { user } = useAuthContext();

  const { pet } = props;

  // Formats the adoption updatedAt date as relative time (e.g., "5 days ago")
  const formatTimeAgo = (updatedAt) =>
    formatDistanceToNow(new Date(updatedAt), { addSuffix: true });

  // Deletes the adopted pet record from the database via DELETE /delete/:id
  const handleReject = async () => {
    setIsDeleting(true);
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
        <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-teal-brand px-3 py-1 text-xs font-bold text-white shadow-xs">
          <i className="fa fa-check-circle text-sun"></i> Adopted
        </span>
        <span className="absolute right-3 bottom-3 rounded-full bg-slate-900/70 px-2.5 py-1 text-[11px] font-medium text-white backdrop-blur-[2px]">
          {formatTimeAgo(pet.updatedAt)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-bricolage m-0 text-xl font-bold text-teal-brand [overflow-wrap:anywhere]">
            {pet.name}
          </h2>
          <span className="shrink-0 rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-teal-brand">
            {pet.type}
          </span>
        </div>

        <div className="space-y-1.5">
          <InfoRow icon="fa-envelope" label="New Owner Email" value={pet.email} />
          <InfoRow icon="fa-phone" label="New Owner Phone" value={pet.phone} />
        </div>

        <div className="mt-auto pt-3">
          <button
            type="button"
            className={`${btnDangerCls} w-full`}
            onClick={handleReject}
            disabled={isDeleting}
          >
            <i className="fa fa-trash"></i>
            <span>{isDeleting ? 'Deleting' : props.deleteBtnText}</span>
          </button>
        </div>
      </div>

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

export default AdoptedCards;
