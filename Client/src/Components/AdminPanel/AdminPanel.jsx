import React from 'react';
import AdminNavBar from './AdminNavBar';
import AdminFooter from './AdminFooter';
import AdminScreen from './AdminScreen';

// Full-height flex shell keeping the Admin Panel header, main workspace, and footer aligned
const AdminPanel = () => {
  return (
    <div className="font-nunito-sans flex min-h-screen flex-col bg-[#f4f7f6] text-teal-ink">
      <AdminNavBar />
      <main className="flex-1">
        <AdminScreen />
      </main>
      <AdminFooter />
    </div>
  );
};

export default AdminPanel;
