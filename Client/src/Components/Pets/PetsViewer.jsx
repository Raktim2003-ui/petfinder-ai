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