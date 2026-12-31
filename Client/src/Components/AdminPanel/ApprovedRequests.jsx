import React, { useState, useEffect, useCallback } from 'react';
import PetCards from './PetCards';
import { useAuthContext } from '../../hooks/UseAuthContext';

// Admin view listing all approved pets currently live on the platform
const ApprovedRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  // Fetches all approved pet listings from GET /approvedPets
  const fetchRequests = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approvedPets`, {
        headers: {
          'Authorization': `Bearer ${user.token}`,
        },
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  // Loads approved pets when the component mounts
  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <div className="flex flex-wrap justify-center">
      {loading ? (
        <p>Loading...</p>
      ) : requests.length > 0 ? (
        requests.map((request) => (
          <PetCards
            key={request._id}
            pet={request}
            updateCards={fetchRequests}
            deleteBtnText={"Delete Post"}
            approveBtn={false}
          />
        ))
      ) : (
        <p>No Approved Pets available</p>
      )}
    </div>
  );
};

export default ApprovedRequests;

/* === OLD CODE (normal CSS version) ===
import React, { useState, useEffect, useCallback } from 'react';
import PetCards from './PetCards';
import { useAuthContext } from '../../hooks/UseAuthContext';

const ApprovedRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuthContext();

  const fetchRequests = useCallback(async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/approvedPets`, {
        headers: {
          'Authorization': `Bearer ${user.token}`
        }
      });
      if (!response.ok) {
        throw new Error('An error occurred');
      }
      const data = await response.json();
      setRequests(data);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }, [user.token]);

  useEffect(() => {
    fetchRequests();
  }, [fetchRequests]);

  return (
    <div className='pet-container'>
      {loading ? (
        <p>Loading...</p>
      ) : (
        requests.length > 0 ? (
          requests.map((request) => (
            <PetCards key={request._id} pet={request} updateCards={fetchRequests} deleteBtnText={"Delete Post"} approveBtn={false} />
          ))
        ) : (
          <p>No Approved Pets available</p>
        )
      )}
    </div>
  );
};

export default ApprovedRequests;
=== END OLD CODE === */
