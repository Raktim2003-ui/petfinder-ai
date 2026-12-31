import React, { useState } from 'react';
import { formatDistanceToNow } from 'date-fns';
import { useAuthContext } from '../../hooks/UseAuthContext';
import {
  adminCardCls,
  btnPrimaryCls,
  btnDangerCls,
  btnSecondaryCls,
  AdminModal,
  InfoRow,
} from './AdminUI';

// Admin card representing a single adoption application form submitted for a pet
const FormCard = (props) => {
  const [showErrorPopup, setShowErrorPopup] = useState(false);
  const [showApproved, setShowApproved] = useState(false);
  const [showDeletedSuccess, setShowDeletedSuccess] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isApproving, setIsApproving] = useState(false);
  const [showDetailsPopup, setShowDetailsPopup] = useState(false);
  const { user } = useAuthContext();

  const { form, pet } = props;

  // Formats the updatedAt timestamp as a relative time string (e.g., "3 hours ago")
  const formatTimeAgo = (updatedAt) =>
    formatDistanceToNow(new Date(updatedAt), { addSuffix: true });

  // Approves an adopter's application, marking the pet status as "Adopted" with adopter contact info
  const handleApprove = async () => {
    setIsApproving(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approving/${form.petId}`, {
        method: 'PUT',
        body: JSON.stringify({
          email: form.email,
          phone: form.phoneNo,
          status: 'Adopted',
        }),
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
      deleteFormAdoptedPet();
    }
  };

  // Deletes all adoption forms for the pet once adoption approval completes
  const deleteFormAdoptedPet = async () => {
    try {
      const deleteResponse = await fetch(
        `${import.meta.env.VITE_API_URL}/form/delete/many/${form.petId}`,
        {
          method: 'DELETE',
          headers: { Authorization: `Bearer ${user.token}` },
        }
      );
      if (!deleteResponse.ok) {
        throw new Error('Failed to delete forms');
      }
    } catch (err) {
      // Errors are intentionally ignored here to preserve original behavior
    } finally {
      setIsApproving(false);
    }
  };

  // Rejects and deletes this single adoption application form
  const handleReject = async () => {
    setIsDeleting(true);
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/reject/${form._id}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${user.token}` },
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
    <article className={adminCardCls}>
      <div className="flex items-center justify-between gap-2 border-b border-slate-100 bg-teal-bg/40 px-4 py-3">
        <span className="truncate text-sm font-bold text-teal-brand">{form.email}</span>
        <span className="shrink-0 rounded-full bg-white px-2.5 py-0.5 text-[11px] font-medium text-slate-500 shadow-xs">
          {formatTimeAgo(form.updatedAt)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <InfoRow icon="fa-phone" label="Phone" value={form.phoneNo} truncate />
        <InfoRow icon="fa-home" label="Living" value={form.livingSituation} truncate />
        <InfoRow icon="fa-briefcase" label="Experience" value={form.previousExperience} truncate />
        <InfoRow icon="fa-paw" label="Other Pets" value={form.familyComposition} truncate />

        <div className="mt-auto flex flex-wrap gap-2 pt-3">
          <button
            type="button"
            className={btnDangerCls}
            onClick={handleReject}
            disabled={isDeleting || isApproving}
          >
            {isDeleting ? 'Deleting' : props.deleteBtnText}
          </button>
          <button
            type="button"
            className={btnSecondaryCls}
            onClick={() => setShowDetailsPopup(true)}
          >
            <i className="fa fa-eye"></i>
            <span>Full</span>
          </button>
          {props.approveBtn && (
            <button
              type="button"
              className={btnPrimaryCls}
              onClick={handleApprove}
              disabled={isDeleting || isApproving}
            >
              {isApproving ? 'Approving' : 'Approve'}
            </button>
          )}
        </div>
      </div>

      {showErrorPopup && (
        <AdminModal title="Connection Error" onClose={() => setShowErrorPopup(false)}>
          <p className="m-0">Oops!... Connection Error</p>
        </AdminModal>
      )}

      {showApproved && (
        <AdminModal
          title="Pet Adopted"
          onClose={() => {
            props.updateCards();
            setShowApproved(false);
          }}
        >
          <p className="mt-0">Pet is Adopted Successfully...</p>
          <p className="mb-0">
            Please contact the Adopter at{' '}
            <a className="font-semibold text-teal-brand" href={`mailto:${form.email}`}>
              {form.email}
            </a>{' '}
            or{' '}
            <a className="font-semibold text-teal-brand" href={`tel:${form.phoneNo}`}>
              {form.phoneNo}
            </a>{' '}
            to arrange the transfer of the pet from our adoption center to their house.
          </p>
        </AdminModal>
      )}

      {showDeletedSuccess && (
        <AdminModal
          title="Request Rejected"
          onClose={() => {
            setShowDeletedSuccess(false);
            props.updateCards();
          }}
        >
          <p className="m-0">Request Rejected Successfully...</p>
        </AdminModal>
      )}

      {showDetailsPopup && (
        <AdminModal title={`${pet.name} — Application`} onClose={() => setShowDetailsPopup(false)}>
          <div className="space-y-2.5">
            <InfoRow icon="fa-envelope" label="Email" value={form.email} />
            <InfoRow icon="fa-phone" label="Phone Number" value={form.phoneNo} />
            <InfoRow icon="fa-home" label="Living Situation" value={form.livingSituation} />
            <InfoRow icon="fa-briefcase" label="Previous Pet Experience" value={form.previousExperience} />
            <InfoRow icon="fa-paw" label="Having Other Pets?" value={form.familyComposition} />
            <p className="m-0 pt-2 text-xs text-slate-400">
              Submitted {formatTimeAgo(form.updatedAt)}
            </p>
          </div>
        </AdminModal>
      )}
    </article>
  );
};

export default FormCard;
