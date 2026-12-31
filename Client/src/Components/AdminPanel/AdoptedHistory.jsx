import React, { useState, useEffect, useCallback } from 'react';
import AdoptedCards from './AdoptedCards';
import { useAuthContext } from '../../hooks/UseAuthContext';
import { LoadingState, EmptyState, gridCls } from './AdminUI';

// Admin view showing all pets that have already been adopted
const AdoptedHistory = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  // Fetches the list of adopted pets from GET /adoptedPets
  const fetchAdoptedPets = useCallback(async () => {
    if (!user?.token) {
      setRequests([]);
      setLoading(false);
      return;
    }
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/adoptedPets`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred while fetching adopted pets');
      }
      const data = await response.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error('Error fetching adopted pets:', error);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  // Loads adopted pet history on mount
  useEffect(() => {
    fetchAdoptedPets();
  }, [fetchAdoptedPets]);

  if (loading) return <LoadingState label="Loading adopted history..." />;
  if (requests.length === 0) return <EmptyState icon="fa-history" message="No Adopted Pets available" />;

  return (
    <div className={gridCls}>
      {requests.map((request) => (
        <AdoptedCards
          key={request._id}
          pet={request}
          updateCards={fetchAdoptedPets}
          deleteBtnText="Delete History"
          approveBtn={false}
        />
      ))}
    </div>
  );
};

export default AdoptedHistory;
