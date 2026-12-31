import React, { useState, useEffect } from 'react';
import { useLogout } from '../../hooks/useLogout';

// Top navigation bar inside the Admin Panel showing brand title, live clock, and logout button
function AdminNavBar() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { logout } = useLogout();

  // Updates the displayed clock every second and clears the interval on unmount
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  // Logs out the admin user and reloads the page to return to the login gate
  const handleLogout = async (e) => {
    e.preventDefault();
    window.location.reload();
    await logout();
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 px-4 py-3 shadow-xs backdrop-blur-sm sm:px-6">
      <div className="mx-auto flex max-w-[1400px] flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-teal-brand text-lg text-sun shadow-sm">
            <i className="fa fa-paw"></i>
          </span>
          <div className="leading-tight">
            <div className="font-bricolage text-lg font-bold text-teal-brand">PetFinds Admin</div>
            <div className="text-[11px] font-semibold tracking-wide text-slate-500 uppercase">
              Management Console
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden items-center gap-2 rounded-full border border-teal-border/60 bg-mint/60 px-3.5 py-1.5 text-xs font-semibold text-teal-brand sm:inline-flex">
            <i className="fa fa-clock-o"></i>
            <span>{currentTime.toLocaleString()}</span>
          </div>
          <button
            type="button"
            onClick={handleLogout}
            className="inline-flex cursor-pointer items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2 text-sm font-semibold text-red-600 transition-colors hover:bg-red-100"
          >
            <i className="fa fa-sign-out"></i>
            <span>Logout</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default AdminNavBar;
