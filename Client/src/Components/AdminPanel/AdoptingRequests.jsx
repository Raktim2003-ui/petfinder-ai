import React, { useState, useEffect, useCallback } from 'react';
import FormCard from './FormCard';
import { useAuthContext } from '../../hooks/UseAuthContext';
import { AdminModal, LoadingState, EmptyState, InfoRow, gridCls } from './AdminUI';

// Admin view grouping incoming adoption application forms under each approved pet
const AdoptingRequests = () => {
  const [forms, setForms] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [petDetailsPopup, setPetDetailsPopup] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [selectedPetId, setSelectedPetId] = useState('');
  const { user } = useAuthContext();

  // Fetches all submitted adoption application forms from GET /form/getForms
  const fetchForms = useCallback(async () => {
    if (!user?.token) {
      setForms([]);
      setLoading(false);
      return;
    }
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/getForms`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setForms(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log(error);
      setForms([]);
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  // Fetches approved pets so each adoption form can be matched to its pet card details
  const fetchPets = useCallback(async () => {
    if (!user?.token) {
      setPets([]);
      return;
    }
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approvedPets`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setPets(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log(error);
      setPets([]);
    }
  }, [user?.token]);

  // Loads both forms and approved pets when the component mounts
  useEffect(() => {
    fetchForms();
    fetchPets();
  }, [fetchForms, fetchPets]);

  // Keeps only pets that currently have at least one pending adoption request
  const petsWithRequests = pets.filter((pet) =>
    forms.some((form) => form.petId === pet._id)
  );

  // Opens the detail popup modal for the clicked pet name
  const displayPetDetails = (pet) => {
    setSelectedPet(pet);
    setPetDetailsPopup(true);
  };

  // Closes the pet detail popup modal and clears the selected pet
  const closePetDetailsPopup = () => {
    setPetDetailsPopup(false);
    setSelectedPet(null);
  };

  // Filters displayed adoption requests to a single pet when chosen from the dropdown
  const handlePetChange = (event) => {
    setSelectedPetId(event.target.value);
  };

  const filteredPets = selectedPetId
    ? petsWithRequests.filter((pet) => pet._id === selectedPetId)
    : petsWithRequests;

  return (
    <div className="space-y-6">
      {/* Filter toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-200/80 bg-white px-4 py-3 shadow-sm">
        <span className="text-sm font-semibold text-slate-600">
          {filteredPets.length} {filteredPets.length === 1 ? 'pet' : 'pets'} with requests
        </span>
        <div className="flex items-center gap-2">
          <label htmlFor="pet-filter" className="text-xs font-bold tracking-wide text-slate-500 uppercase">
            Filter
          </label>
          <select
            id="pet-filter"
            onChange={handlePetChange}
            value={selectedPetId}
            className="cursor-pointer rounded-xl border border-slate-200 bg-slate-50 px-3 py-1.5 text-sm font-semibold text-teal-brand outline-none transition-colors hover:border-teal-brand focus:border-teal-brand"
          >
            <option value="">All Requests</option>
            {petsWithRequests.map((pet) => (
              <option key={pet._id} value={pet._id}>
                {pet.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {loading ? (
        <LoadingState label="Loading adoption requests..." />
      ) : filteredPets.length > 0 ? (
        <div className="space-y-8">
          {filteredPets.map((pet) => {
            const petForms = forms.filter((form) => form.petId === pet._id);
            return (
              <div key={pet._id} className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <button
                    type="button"
                    onClick={() => displayPetDetails(pet)}
                    className="font-bricolage inline-flex cursor-pointer items-center gap-2 rounded-xl border border-teal-border bg-white px-3.5 py-1.5 text-lg font-bold text-teal-brand shadow-xs transition-colors hover:bg-mint"
                  >
                    <i className="fa fa-paw text-sm text-gold-badge"></i>
                    <span>{pet.name}</span>
                    <i className="fa fa-external-link text-xs text-slate-400"></i>
                  </button>
                  <span className="rounded-full bg-mint px-2.5 py-0.5 text-xs font-bold text-teal-brand">
                    {petForms.length} {petForms.length === 1 ? 'applicant' : 'applicants'}
                  </span>
                </div>

                <div className={gridCls}>
                  {petForms.map((form) => (
                    <FormCard
                      key={form._id}
                      form={form}
                      pet={pet}
                      updateCards={fetchForms}
                      deleteBtnText="Reject"
                      approveBtn={true}
                    />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <EmptyState icon="fa-heart" message="No adoption requests available for any pet." />
      )}

      {petDetailsPopup && selectedPet && (
        <AdminModal title={selectedPet.name} onClose={closePetDetailsPopup}>
          <div className="space-y-4">
            <img
              className="aspect-[16/10] w-full rounded-xl object-cover"
              src={`${import.meta.env.VITE_API_URL}/images/${selectedPet.filename}`}
              alt={selectedPet.name}
            />
            <div className="space-y-2">
              <InfoRow icon="fa-paw" label="Type" value={selectedPet.type} />
              <InfoRow icon="fa-birthday-cake" label="Age" value={selectedPet.age} />
              <InfoRow icon="fa-map-marker" label="Location" value={selectedPet.area} />
              <InfoRow icon="fa-envelope" label="Owner Email" value={selectedPet.email} />
              <InfoRow icon="fa-phone" label="Owner Phone" value={selectedPet.phone} />
              <InfoRow icon="fa-comment-o" label="Justification" value={selectedPet.justification} />
            </div>
          </div>
        </AdminModal>
      )}
    </div>
  );
};

export default AdoptingRequests;
