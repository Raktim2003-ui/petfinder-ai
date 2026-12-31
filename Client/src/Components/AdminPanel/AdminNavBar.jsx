import React, { useState, useEffect } from 'react';
import { useLogout } from '../../hooks/useLogout';

// Top navigation bar inside the Admin Panel showing title, live clock, and logout button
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
    <nav className="flex items-center justify-between bg-brand-orange px-5 py-[10px] text-white">
      <div className="text-[24px] font-bold">Admin Panel</div>
      <div className="font-varela text-[16px]">{currentTime.toLocaleString()}</div>
      <h3
        className="m-0 cursor-pointer font-bold text-white transition-all duration-300 ease-in-out hover:mr-1 hover:text-white"
        onClick={handleLogout}
      >
        Logout
      </h3>
    </nav>
  );
}

export default AdminNavBar;

/* === OLD CODE (normal CSS version) ===
import React, { useState, useEffect } from 'react';
import {useLogout} from '../../hooks/useLogout'

function AdminNavBar() {
  const [currentTime, setCurrentTime] = useState(new Date());
  const {logout} = useLogout()

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => {
      clearInterval(interval);
    };
  }, []);

  const handleLogout = async (e) => {
    e.preventDefault();
    window.location.reload()
    await logout()
  }

  return (
    <nav className="navbar">
      <div className="navbar-brand">Admin Panel</div>
      <div className="navbar-time">{currentTime.toLocaleString()}</div>
      <h3 className='logout-btn' onClick={handleLogout}>Logout</h3>
    </nav>
  );
}

export default AdminNavBar;
=== END OLD CODE === */
