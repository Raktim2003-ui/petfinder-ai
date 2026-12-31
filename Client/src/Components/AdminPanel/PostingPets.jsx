import React, { useState, useEffect, useCallback } from 'react';
import PetCards from './PetCards';
import { useAuthContext } from '../../hooks/UseAuthContext';
import { LoadingState, EmptyState, gridCls } from './AdminUI';

// Admin view listing all pending pet submission requests waiting for approval or rejection
const PostingPets = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  // Fetches pending pet submissions from GET /request using the admin's JWT token
  const fetchRequests = useCallback(async () => {
    if (!user?.token) {
      setRequests([]);
      setLoading(false);
      return;
    }
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/request`, {
        headers: {
          Authorization: `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setRequests(Array.isArray(data) ? data : []);
    } catch (error) {
      console.log(error);
      setRequests([]);
    } finally {
      setLoading(false);
    }
  }, [user?.token]);

  // Loads pending pet requests when the component mounts
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  if (loading) return <LoadingState label="Loading pending requests..." />;
  if (requests.length === 0) return <EmptyState icon="fa-inbox" message="No requests available" />;

  return (
    <div className={gridCls}>
      {requests.map((request) => (
        <PetCards
          key={request._id}
          pet={request}
          updateCards={fetchRequests}
          deleteBtnText="Reject"
          approveBtn={true}
        />
      ))}
    </div>
  );
};

export default PostingPets;
