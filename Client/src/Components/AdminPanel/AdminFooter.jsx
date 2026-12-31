import React from 'react';

// Footer bar displayed at the bottom of the Admin Panel
function AdminFooter() {
  return (
    <footer className="w-full bg-brand-orange p-[10px] text-center text-white">
      <p className="m-0">&copy; {new Date().getFullYear()} Admin Panel. All rights reserved.</p>
    </footer>
  );
}

export default AdminFooter;

/* === OLD CODE (normal CSS version) ===
import React from 'react';

function AdminFooter() {
  return (
    <footer className="admin-footer">
      <p>&copy; {new Date().getFullYear()} Admin Panel. All rights reserved.</p>
    </footer>
  );
}

export default AdminFooter;
=== END OLD CODE === */
