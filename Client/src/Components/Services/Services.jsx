import React, { useState } from 'react';
import AdoptSection from './AdoptSection';
import PostPetSection from './PostPetSection';
// Old CSS import (replaced by Tailwind CSS):
// import './Services.css';

// Services page with an animated pill toggle switching between Post a Pet and Adopt a Pet
const Services = () => {
  // Tracks which tab panel is currently visible ('post' or 'adopt')
  const [activeTab, setActiveTab] = useState('post');

  return (
    <div className="box-border flex min-h-screen flex-col items-center overflow-x-hidden bg-teal-bg p-4">
      <div className="relative mx-auto my-5 grid w-[min(320px,90%)] grid-cols-2 rounded-[50px] bg-white p-1">
        <span
          className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-[50px] bg-teal-brand transition-transform duration-300 ease-in-out ${
            activeTab === 'adopt' ? 'translate-x-full' : ''
          }`}
        />

        <button
          type="button"
          className={`relative z-[1] cursor-pointer border-0 bg-transparent p-[10px] font-semibold ${
            activeTab === 'post' ? 'text-white' : 'text-[#333]'
          }`}
          onClick={() => setActiveTab('post')}
        >
          Post a Pet
        </button>

        <button
          type="button"
          className={`relative z-[1] cursor-pointer border-0 bg-transparent p-[10px] font-semibold ${
            activeTab === 'adopt' ? 'text-white' : 'text-[#333]'
          }`}
          onClick={() => setActiveTab('adopt')}
        >
          Adopt a Pet
        </button>
      </div>

      <div
        className="w-full max-w-[700px] animate-slide-left"
        hidden={activeTab !== 'post'}
      >
        <div className="w-full max-w-[50vw]">
          <PostPetSection />
        </div>
      </div>

      <div
        className="w-full max-w-[700px] animate-slide-right"
        hidden={activeTab !== 'adopt'}
      >
        <div className="w-full max-w-[50vw]">
          <AdoptSection />
        </div>
      </div>
    </div>
  );
};

export default Services;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react'
import AdoptSection from './AdoptSection'
import PostPetSection from './PostPetSection'
import './Services.css'

const Services = () => {
  const [activeTab, setActiveTab] = useState('post')

  return (
    <div className='main-container services-page'>
      <div className='toggle'>
        <span className={`toggle-slider ${activeTab === 'adopt' ? 'right' : ''}`} />

        <button
          type='button'
          className={activeTab === 'post' ? 'active' : ''}
          onClick={() => setActiveTab('post')}
        >
          Post a Pet
        </button>

        <button
          type='button'
          className={activeTab === 'adopt' ? 'active' : ''}
          onClick={() => setActiveTab('adopt')}
        >
          Adopt a Pet
        </button>
      </div>

      <div className='services-panel from-left' hidden={activeTab !== 'post'}>
        <div className='post-pet'>
          <PostPetSection />
        </div>
      </div>

      <div className='services-panel from-right' hidden={activeTab !== 'adopt'}>
        <div className='adopt-pet'>
          <AdoptSection />
        </div>
      </div>
    </div>
  )
}

export default Services
=== END OLD CODE === */
