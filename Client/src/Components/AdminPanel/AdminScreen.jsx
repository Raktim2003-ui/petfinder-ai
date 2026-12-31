import React, { useState } from 'react';
import PostingPets from './PostingPets';
import AdoptingRequests from './AdoptingRequests';
import AdoptedHistory from './AdoptedHistory';
import ApprovedRequests from './ApprovedRequests';
import Dashboard from './Dashboard';

// Sidebar navigation definitions paired with each section's header copy
const navItems = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'fa-pie-chart',
    title: 'Overview Dashboard',
    subtitle: 'Track registered users and pet distribution across the platform.',
  },
  {
    id: 'postingPet',
    label: 'Post Pet Requests',
    icon: 'fa-inbox',
    title: 'Post Pet Requests',
    subtitle: 'Review newly submitted pets before publishing them to users.',
  },
  {
    id: 'approvedRequests',
    label: 'Approved Pets',
    icon: 'fa-check-circle',
    title: 'Approved Pets',
    subtitle: 'Manage pets that are currently live and available for adoption.',
  },
  {
    id: 'adoptingPet',
    label: 'Adoption Requests',
    icon: 'fa-heart',
    title: 'Adoption Requests',
    subtitle: 'Evaluate adopter applications and assign pets to their new homes.',
  },
  {
    id: 'adoptedHistory',
    label: 'Adopted History',
    icon: 'fa-history',
    title: 'Adopted History',
    subtitle: 'View and maintain records of completed pet adoptions.',
  },
];

// Responsive Admin Panel workspace with sidebar navigation and active section panel
const AdminScreen = () => {
  const [screen, setScreen] = useState('dashboard');
  const current = navItems.find((item) => item.id === screen) || navItems[0];

  return (
    <div className="mx-auto flex w-full max-w-[1400px] flex-col gap-6 px-4 py-6 sm:px-6 lg:flex-row lg:items-start">
      {/* Sidebar navigation on desktop, horizontal pill bar on smaller screens */}
      <aside className="w-full shrink-0 rounded-2xl border border-slate-200/80 bg-white p-3 shadow-sm lg:sticky lg:top-[84px] lg:w-64">
        <nav className="flex flex-row gap-1.5 overflow-x-auto lg:flex-col" aria-label="Admin navigation">
          {navItems.map(({ id, label, icon }) => {
            const active = screen === id;
            return (
              <button
                key={id}
                type="button"
                onClick={() => setScreen(id)}
                className={`flex shrink-0 cursor-pointer items-center gap-3 rounded-xl border-0 px-3.5 py-2.5 text-left text-sm font-semibold transition-all ${
                  active
                    ? 'bg-teal-brand text-white shadow-sm'
                    : 'bg-transparent text-slate-600 hover:bg-mint/70 hover:text-teal-brand'
                }`}
              >
                <i
                  className={`fa ${icon} w-4 text-center ${
                    active ? 'text-sun' : 'text-teal-brand/70'
                  }`}
                ></i>
                <span className="whitespace-nowrap">{label}</span>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main active content pane */}
      <section className="min-w-0 flex-1">
        <div className="mb-5 flex flex-col gap-1 border-b border-slate-200/80 pb-4">
          <h1 className="font-bricolage m-0 text-2xl font-bold text-teal-brand sm:text-[28px]">
            {current.title}
          </h1>
          <p className="m-0 text-sm text-slate-500">{current.subtitle}</p>
        </div>

        {screen === 'dashboard' && <Dashboard />}
        {screen === 'postingPet' && <PostingPets />}
        {screen === 'approvedRequests' && <ApprovedRequests />}
        {screen === 'adoptingPet' && <AdoptingRequests />}
        {screen === 'adoptedHistory' && <AdoptedHistory />}
      </section>
    </div>
  );
};

export default AdminScreen;
