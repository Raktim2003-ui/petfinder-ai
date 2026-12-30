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