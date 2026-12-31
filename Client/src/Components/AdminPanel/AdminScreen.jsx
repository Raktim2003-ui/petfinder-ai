import React, { useState } from 'react';
import PostingPets from './PostingPets';
import AdoptingRequests from './AdoptingRequests';
import AdoptedHistory from './AdoptedHistory';
import ApprovedRequests from './ApprovedRequests';
import Dashboard from './Dashboard';

// Shared style for sidebar navigation links in the Admin Panel
const menuItemCls =
  "font-varela my-[10px] flex cursor-pointer justify-start border-b-2 border-brand-orange pb-[10px] text-[large] font-bold text-brand-orange hover:opacity-80";

// Two-column Admin Panel layout with sidebar menu and active management view
const AdminScreen = () => {
  // Tracks which admin section is currently selected in the right pane
  const [screen, setScreen] = useState('dashboard');

  return (
    <div className="flex justify-between py-[50px]">
      <div className="flex min-w-[20vw] max-w-[20vw] flex-col items-center p-[25px]">
        <div>
          <p className={menuItemCls} onClick={() => setScreen('dashboard')}>Dashboard</p>
          <p className={menuItemCls} onClick={() => setScreen('postingPet')}>Post Pet Requests</p>
          <p className={menuItemCls} onClick={() => setScreen('approvedRequests')}>Approved Pets</p>
          <p className={menuItemCls} onClick={() => setScreen('adoptingPet')}>Adoption Requests</p>
          <p className={menuItemCls} onClick={() => setScreen('adoptedHistory')}>Adopted History</p>
        </div>
      </div>
      <div className="min-w-[80vw] max-w-[80vw] border-l-[3px] border-brand-orange px-[4vw]">
        {screen === 'dashboard' && <Dashboard />}
        {screen === 'postingPet' && <PostingPets />}
        {screen === 'approvedRequests' && <ApprovedRequests />}
        {screen === 'adoptingPet' && <AdoptingRequests />}
        {screen === 'adoptedHistory' && <AdoptedHistory />}
      </div>
    </div>
  );
};

export default AdminScreen;

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react'
import PostingPets from './PostingPets'
import AdoptingRequests from './AdoptingRequests'
import AdoptedHistory from './AdoptedHistory'
import ApprovedRequests from './ApprovedRequests'
import Dashboard from './Dashboard'

const AdminScreen = () => {
  const [screen, setScreen] = useState('dashboard')

  return (
    <div className='admin-screen-container'>
      <div className='admin-screen-left'>
        <div>
          <p onClick={() => setScreen('dashboard')}>Dashboard</p>
          <p onClick={() => setScreen('postingPet')}>Post Pet Requests</p>
          <p onClick={() => setScreen('approvedRequests')}>Approved Pets</p>
          <p onClick={() => setScreen('adoptingPet')}>Adoption Requests</p>
          <p onClick={() => setScreen('adoptedHistory')}>Adopted History</p>
        </div>
      </div>
      <div className='admin-screen-right'>
        {screen === 'dashboard' && <Dashboard />}
        {screen === 'postingPet' && <PostingPets />}
        {screen === 'approvedRequests' && <ApprovedRequests />}
        {screen === 'adoptingPet' && <AdoptingRequests />}
        {screen === 'adoptedHistory' && <AdoptedHistory />}
      </div>
    </div>
  )
}

export default AdminScreen
=== END OLD CODE === */
