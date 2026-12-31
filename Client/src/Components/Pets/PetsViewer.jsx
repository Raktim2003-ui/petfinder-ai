import React, { useState } from 'react';
import AdoptForm from '../AdoptForm/AdoptForm';
import { formatDistanceToNow } from 'date-fns';
// Old CSS import (replaced by Tailwind CSS):
// import './PetsViewer.css';

// Individual pet card displaying photo, details, posted time, and adoption form popup trigger
const PetsViewer = ({ pet }) => {
  const [showPopup, setShowPopup] = useState(false);

  // Opens or closes the adoption application popup modal for this pet
  const togglePopup = () => setShowPopup(!showPopup);

  return (
    <article className="font-nunito-sans m-3 flex w-[min(310px,100%)] flex-col rounded-[24px] border border-teal-card-border bg-white text-teal-ink">
      <div className="relative">
        <img
          src={`${import.meta.env.VITE_API_URL}/images/${pet.filename}`}
          alt={pet.name}
          className="block aspect-[4/3] w-full rounded-t-[23px] object-cover"
        />
        <span className="absolute -bottom-[14px] left-[14px] rounded-[50px] bg-gold-badge px-4 py-1 font-bold">
          {pet.type}
        </span>
      </div>

      <div className="flex flex-1 flex-col px-[18px] pt-6 pb-[18px]">
        <h2 className="font-bricolage mt-0 mb-[10px] text-[1.5rem] font-bold text-teal-brand [overflow-wrap:anywhere]">
          {pet.name}
        </h2>
        <dl className="m-0">
          <div className="flex justify-between gap-3 border-b border-dashed border-teal-border py-[6px]">
            <dt className="text-teal-muted">Age</dt>
            <dd className="m-0 text-right font-bold [overflow-wrap:anywhere]">{pet.age}</dd>
          </div>
          <div className="flex justify-between gap-3 border-b border-dashed border-teal-border py-[6px]">
            <dt className="text-teal-muted">Location</dt>
            <dd className="m-0 text-right font-bold [overflow-wrap:anywhere]">{pet.area}</dd>
          </div>
        </dl>
        <p className="mt-[10px] mb-[14px] text-[0.85rem] text-teal-muted">
          Posted {formatDistanceToNow(new Date(pet.updatedAt), { addSuffix: true })}
        </p>
        <button
          type="button"
          className="font-nunito-sans mt-auto cursor-pointer rounded-[50px] border-0 bg-teal-brand p-3 text-[1rem] font-bold text-white hover:bg-teal-hover focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-gold-badge"
          onClick={togglePopup}
        >
          Show interest <i className="fa fa-paw"></i>
        </button>
      </div>

      {showPopup && (
        <div className="fixed top-0 left-0 z-[1000] flex h-full w-full items-center justify-center rounded-[5px] bg-black/50 shadow-[0_0_10px_rgba(0,0,0,0.2)]">
          <div className="max-w-[80%] overflow-x-hidden overflow-y-auto rounded-[5px] bg-white p-5 [overflow-wrap:break-word] shadow-[0_0_10px_rgba(0,0,0,0.2)]">
            <AdoptForm closeForm={togglePopup} pet={pet} />
          </div>
          <button
            type="button"
            onClick={togglePopup}
            className="mt-[10px] cursor-pointer border-0 bg-[#ff1900] px-[15px] py-2 text-white"
          >
            Close <i className="fa fa-times ml-[5px]"></i>
          </button>
        </div>
      )}
    </article>
  );
};

export default PetsViewer;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react';
import AdoptForm from '../AdoptForm/AdoptForm';
import { formatDistanceToNow } from 'date-fns';
import './PetsViewer.css';

const PetsViewer = ({ pet }) => {
  const [showPopup, setShowPopup] = useState(false);
  const togglePopup = () => setShowPopup(!showPopup);

  return (
    <article className='pc'>
      <div className='pc-photo'>
        <img src={`${import.meta.env.VITE_API_URL}/images/${pet.filename}`} alt={pet.name} />
        <span className='pc-type'>{pet.type}</span>
      </div>

      <div className='pc-body'>
        <h2>{pet.name}</h2>
        <dl>
          <div><dt>Age</dt><dd>{pet.age}</dd></div>
          <div><dt>Location</dt><dd>{pet.area}</dd></div>
        </dl>
        <p className='pc-time'>
          Posted {formatDistanceToNow(new Date(pet.updatedAt), { addSuffix: true })}
        </p>
        <button type='button' className='pc-button' onClick={togglePopup}>
          Show interest <i className="fa fa-paw"></i>
        </button>
      </div>

      {showPopup && (
        <div className='popup'>
          <div className='popup-content'>
            <AdoptForm closeForm={togglePopup} pet={pet} />
          </div>
          <button type='button' onClick={togglePopup} className='close-btn'>
            Close <i className="fa fa-times"></i>
          </button>
        </div>
      )}
    </article>
  );
};

export default PetsViewer;
=== END OLD CODE === */
