import React from 'react';

// Subtle footer displayed at the bottom of the Admin Panel
function AdminFooter() {
  return (
    <footer className="mt-auto border-t border-slate-200/80 bg-white px-4 py-3.5 text-center text-xs font-medium text-slate-500">
      <p className="m-0">
        &copy; {new Date().getFullYear()} <span className="font-bold text-teal-brand">PetFinds</span> Admin Panel. All rights reserved.
      </p>
    </footer>
  );
}

export default AdminFooter;
