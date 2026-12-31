import React, { useState, useEffect, useCallback } from 'react';
import FormCard from './FormCard';
import { useAuthContext } from '../../hooks/UseAuthContext';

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
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/getForms`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setForms(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  // Fetches approved pets so each adoption form can be matched to its pet card details
  const fetchPets = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approvedPets`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.log(error);
    }
  }, []);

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
    <div>
      <div className="mb-5 text-right">
        <select
          className="cursor-pointer rounded-[15px] border-0 bg-brand-orange px-[5px] py-[6px] font-bold text-white hover:bg-hover-orange focus:outline-none"
          onChange={handlePetChange}
          value={selectedPetId}
        >
          <option value="">All Requests</option>
          {petsWithRequests.map((pet) => (
            <option key={pet._id} value={pet._id}>
              {pet.name}
            </option>
          ))}
        </select>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : filteredPets.length > 0 ? (
        filteredPets.map((pet) => {
          const petForms = forms.filter((form) => form.petId === pet._id);
          return (
            <div key={pet._id} className="flex flex-col flex-wrap">
              <div>
                <h2
                  className="inline cursor-pointer text-[1.5em] font-bold text-brand-orange"
                  onClick={() => displayPetDetails(pet)}
                >
                  {pet.name}
                </h2>
              </div>
              <div className="flex flex-row flex-wrap">
                {petForms.map((form) => (
                  <FormCard
                    key={form._id}
                    form={form}
                    pet={pet}
                    updateCards={fetchForms}
                    deleteBtnText={'Reject'}
                    approveBtn={true}
                  />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <p>No adoption requests available for any pet.</p>
      )}

      {petDetailsPopup && selectedPet && (
        <div className="fixed top-0 left-0 z-[1000] flex h-full w-full items-center justify-center rounded-[5px] bg-black/50 shadow-[0_0_10px_rgba(0,0,0,0.2)]">
          <div className="max-w-[80%] overflow-x-hidden overflow-y-auto rounded-[5px] bg-white p-5 [overflow-wrap:break-word] shadow-[0_0_10px_rgba(0,0,0,0.2)]">
            <div className="m-[10px] flex w-[310px] flex-col overflow-hidden border border-brand-orange">
              <div className="min-w-[250px] max-w-[250px]">
                <img
                  className="h-[180px] w-[310px] object-cover"
                  src={`${import.meta.env.VITE_API_URL}/images/${selectedPet.filename}`}
                  alt={selectedPet.name}
                />
              </div>
              <div className="px-[10px] py-[5px]">
                <h2 className="font-varela my-[5px] text-center font-bold text-brand-orange">
                  {selectedPet.name}
                </h2>
                <p className="font-varela text-brand-orange"><b>Type:</b> {selectedPet.type}</p>
                <p className="font-varela text-brand-orange"><b>Age:</b> {selectedPet.age}</p>
                <p className="font-varela text-brand-orange"><b>Location:</b> {selectedPet.area}</p>
                <p className="font-varela text-brand-orange"><b>Owner Email:</b> {selectedPet.email}</p>
                <p className="font-varela text-brand-orange"><b>Owner Phone:</b> {selectedPet.phone}</p>
                <p className="font-varela text-brand-orange"><b>Justification:</b> {selectedPet.justification}</p>
              </div>
            </div>
            <button
              onClick={closePetDetailsPopup}
              className="mt-[10px] cursor-pointer border-0 bg-[#ff1900] px-[15px] py-2 text-white"
            >
              Close <i className="fa fa-times ml-[5px]"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdoptingRequests;

/* === OLD CODE (normal CSS version) ===
import React, { useState, useEffect, useCallback } from 'react';
import FormCard from './FormCard';
import { useAuthContext } from '../../hooks/UseAuthContext';

const AdoptingRequests = () => {
  const [forms, setForms] = useState([]);
  const [pets, setPets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [petDetailsPopup, setPetDetailsPopup] = useState(false);
  const [selectedPet, setSelectedPet] = useState(null);
  const [selectedPetId, setSelectedPetId] = useState('');
  const { user } = useAuthContext();

  const fetchForms = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/form/getForms`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setForms(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  const fetchPets = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approvedPets`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.log(error);
    }
  }, []);

  useEffect(() => {
    fetchForms();
    fetchPets();
  }, [fetchForms, fetchPets]);

  const petsWithRequests = pets.filter((pet) =>
    forms.some((form) => form.petId === pet._id)
  );

  const displayPetDetails = (pet) => {
    setSelectedPet(pet);
    setPetDetailsPopup(true);
  };

  const closePetDetailsPopup = () => {
    setPetDetailsPopup(false);
    setSelectedPet(null);
  };

  const handlePetChange = (event) => {
    setSelectedPetId(event.target.value);
  };

  const filteredPets = selectedPetId
    ? petsWithRequests.filter(pet => pet._id === selectedPetId)
    : petsWithRequests;

  return (
    <div>
      <div className="dropdown-container" style={{ textAlign: 'right', marginBottom: '20px' }}>
        <select className='req-filter-selection' onChange={handlePetChange} value={selectedPetId}>
          <option value="">All Requests</option>
          {petsWithRequests.map((pet) => (
            <option key={pet._id} value={pet._id}>
              {pet.name}
            </option>
          ))}
        </select>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : filteredPets.length > 0 ? (
        filteredPets.map((pet) => {
          const petForms = forms.filter((form) => form.petId === pet._id);
          return (
            <div key={pet._id} className='form-container'>
              <div>
                <h2 className='clickable-pet-name' onClick={() => displayPetDetails(pet)}>
                  {pet.name}
                </h2>
              </div>
              <div className='form-child-container'>
                {petForms.map((form) => (
                  <FormCard
                    key={form._id}
                    form={form}
                    pet={pet}
                    updateCards={fetchForms}
                    deleteBtnText={'Reject'}
                    approveBtn={true}
                  />
                ))}
              </div>
            </div>
          );
        })
      ) : (
        <p>No adoption requests available for any pet.</p>
      )}

      {petDetailsPopup && selectedPet && (
        <div className='popup'>
          <div className='popup-content'>
            <div className='pet-view-card'>
              <div className='pet-card-pic'>
                <img src={`${import.meta.env.VITE_API_URL}/images/${selectedPet.filename}`} alt={selectedPet.name} />
              </div>
              <div className='pet-card-details'>
                <h2>{selectedPet.name}</h2>
                <p><b>Type:</b> {selectedPet.type}</p>
                <p><b>Age:</b> {selectedPet.age}</p>
                <p><b>Location:</b> {selectedPet.area}</p>
                <p><b>Owner Email:</b> {selectedPet.email}</p>
                <p><b>Owner Phone:</b> {selectedPet.phone}</p>
                <p><b>Justification:</b> {selectedPet.justification}</p>
              </div>
            </div>
            <button onClick={closePetDetailsPopup} className='close-btn'>
              Close <i className="fa fa-times"></i>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdoptingRequests;
=== END OLD CODE === */
