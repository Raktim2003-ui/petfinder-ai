import React from 'react';
import { Link } from 'react-router-dom';

// Fallback 404 page shown when a user visits a route that does not exist
const FourOhFourPage = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center bg-[#f8f9fa] text-center">
      <h1 className="text-[120px] font-bold text-brand-orange">404</h1>
      <p className="mb-5 text-[24px] text-brand-orange">
        Oops! The page you’re looking for does not exist.
      </p>
      <Link
        to="/"
        className="text-[18px] font-bold text-brand-orange no-underline hover:underline"
      >
        Go to Home
      </Link>
    </div>
  );
};

export default FourOhFourPage;

/* === OLD CODE (normal CSS version) ===
import React from 'react';
import { Link } from 'react-router-dom';

const FourOhFourPage = () => {
  return (
    <div className="page-not-found-container">
      <h1 className="page-not-found-title">404</h1>
      <p className="page-not-found-message">Oops! The page you’re looking for does not exist.</p>
      <Link to="/" className="page-not-found-home-link">Go to Home</Link>
    </div>
  );
};

export default FourOhFourPage;
=== END OLD CODE === */
