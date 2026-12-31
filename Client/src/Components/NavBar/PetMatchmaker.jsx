import React, { useState } from 'react';
import axios from 'axios';
import { useAuthContext } from '../../hooks/UseAuthContext';
// Old CSS import (replaced by Tailwind CSS):
// import './PetMatchmaker.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

// Shared Tailwind styling for the matchmaker quiz dropdown fields
const selectCls =
  "font-nunito w-full cursor-pointer rounded-[14px] border-2 border-transparent bg-mint px-[14px] py-3 text-[0.95rem] font-semibold text-mm-ink hover:border-[#9cc5b4] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-coral";

// AI Pet Matchmaker page: collects lifestyle answers and shows top AI-ranked pet matches
export default function PetMatchmaker() {
  const { user } = useAuthContext();

  const [form, setForm] = useState({
    livingSpace: 'Apartment',
    dailyTime: '1-2 hours',
    hasKidsOrPets: 'No',
    experience: 'First-time owner',
    preferredType: 'Any',
  });

  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // Updates the lifestyle quiz state when any select dropdown changes
  const handleChange = (e) => {
    setForm((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  // Sends quiz answers with the user's JWT token to POST /ai/match to get AI recommendations
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMatches([]);

    try {
      const token = user?.token;

      if (!token) {
        setError('Please log in again to use the AI Matchmaker.');
        return;
      }

      const res = await axios.post(`${API_URL}/ai/match`, form, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setMatches(res.data.matches || []);
      if (res.data.matches?.length === 0 && res.data.message) {
        setError(res.data.message);
      }
    } catch (err) {
      setError(
        err.response?.data?.error ||
          'Could not fetch AI matches. Make sure you are logged in and the server is running.'
      );
    } finally {
      setLoading(false);
    }
  };

  // Returns collar-tag badge color classes based on the AI match score percentage
  const getScoreClass = (score) => {
    const base =
      "font-baloo absolute top-3 right-3 grid h-[68px] w-[68px] rotate-[8deg] place-content-center rounded-full border-[3px] border-white p-[6px] text-center text-[1rem] leading-[1.05] font-extrabold";
    if (score >= 80) return `${base} bg-pine text-white`;
    if (score >= 60) return `${base} bg-sun text-mm-ink`;
    return `${base} bg-[#66756f] text-white`;
  };

  return (
    <div className="font-nunito mx-auto my-8 box-border max-w-[980px] px-4 pb-16 text-mm-ink">
      {/* Dark green header banner with decorative paw print */}
      <div className="relative overflow-hidden rounded-tl-[32px] rounded-tr-[32px] rounded-br-[32px] rounded-bl-[8px] bg-pine px-10 pt-11 pb-[88px] text-white after:pointer-events-none after:absolute after:top-4 after:right-6 after:rotate-[18deg] after:text-[8rem] after:opacity-[0.18] after:content-['🐾'] max-[560px]:px-[22px] max-[560px]:pt-8 max-[560px]:pb-[76px] max-[560px]:after:text-[5rem]">
        <span className="inline-block rounded-full bg-sun px-[14px] py-1 text-[0.85rem] font-bold text-mm-ink">
          AI-Powered Matching
        </span>
        <h1 className="font-baloo mt-[14px] mb-[10px] text-[clamp(2rem,5vw,3.1rem)] leading-[1.1] font-extrabold text-white">
          Find Your Perfect Pet Match
        </h1>
        <p className="m-0 max-w-[540px] leading-[1.6] text-[#d5e8e0]">
          Tell us about your home and daily routine, and our AI will recommend the best approved
          pets currently available on PetFinds.
        </p>
      </div>

      {/* Quiz card overlapping the banner bottom */}
      <form
        className="relative mx-5 -mt-[52px] mb-8 rounded-[24px] border-2 border-pine bg-white p-7 text-mm-ink shadow-[8px_8px_0_var(--color-sun)] max-[560px]:mx-2 max-[560px]:p-5"
        onSubmit={handleSubmit}
      >
        <div className="mb-6 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-[18px]">
          <div className="flex flex-col gap-[6px]">
            <label htmlFor="livingSpace" className="text-[0.9rem] font-bold">Living Space</label>
            <select id="livingSpace" name="livingSpace" value={form.livingSpace} onChange={handleChange} className={selectCls}>
              <option value="Apartment">Apartment</option>
              <option value="House with small yard">House with small yard</option>
              <option value="Large house with big yard">Large house with big yard</option>
            </select>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="dailyTime" className="text-[0.9rem] font-bold">Daily Free Time</label>
            <select id="dailyTime" name="dailyTime" value={form.dailyTime} onChange={handleChange} className={selectCls}>
              <option value="Less than 1 hour">Less than 1 hour</option>
              <option value="1-2 hours">1-2 hours</option>
              <option value="3+ hours">3+ hours</option>
            </select>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="hasKidsOrPets" className="text-[0.9rem] font-bold">Kids or Other Pets</label>
            <select id="hasKidsOrPets" name="hasKidsOrPets" value={form.hasKidsOrPets} onChange={handleChange} className={selectCls}>
              <option value="No">No</option>
              <option value="Young kids">Young kids</option>
              <option value="Other pets">Other pets</option>
              <option value="Both kids and pets">Both kids and pets</option>
            </select>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="experience" className="text-[0.9rem] font-bold">Experience Level</label>
            <select id="experience" name="experience" value={form.experience} onChange={handleChange} className={selectCls}>
              <option value="First-time owner">First-time owner</option>
              <option value="Some experience">Some experience</option>
              <option value="Experienced owner">Experienced owner</option>
            </select>
          </div>

          <div className="flex flex-col gap-[6px]">
            <label htmlFor="preferredType" className="text-[0.9rem] font-bold">Preferred Pet Type</label>
            <select id="preferredType" name="preferredType" value={form.preferredType} onChange={handleChange} className={selectCls}>
              <option value="Any">Any</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Bird">Bird</option>
              <option value="Fish">Fish</option>
            </select>
          </div>
        </div>

        <button
          className="font-baloo flex w-full cursor-pointer items-center justify-center gap-[10px] rounded-full border-0 bg-coral px-5 py-[15px] text-[1.15rem] font-extrabold text-white hover:enabled:bg-[#b93f1e] focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-coral disabled:cursor-not-allowed disabled:opacity-70"
          type="submit"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="h-[18px] w-[18px] animate-mm-spin rounded-full border-[3px] border-white/35 border-t-white" />
              Finding your best matches...
            </>
          ) : (
            'Find My Match'
          )}
        </button>
      </form>

      {error && (
        <div className="mb-6 rounded-[16px] border-2 border-dashed border-coral bg-[#fff0eb] px-[18px] py-[14px] text-center text-[#8c2d12]">
          {error}
        </div>
      )}

      {matches.length > 0 && (
        <section>
          <h2 className="font-baloo mt-10 mb-[18px] text-[1.7rem] font-extrabold">
            Top Matches for You
          </h2>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(270px,1fr))] gap-6">
            {matches.map((item) => (
              <div
                key={item.petId}
                className="flex flex-col overflow-hidden rounded-[24px] border-2 border-[#cfe3da] bg-white text-mm-ink"
              >
                <div className="relative h-[240px] bg-mint">
                  <img
                    className="block h-full w-full object-contain"
                    src={`${API_URL}/images/${item.pet.filename}`}
                    alt={item.pet.name}
                  />
                  <span className={getScoreClass(item.score)}>{item.score}% Match</span>
                </div>

                <div className="flex flex-1 flex-col p-[18px]">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-baloo m-0 text-[1.5rem] font-extrabold">
                      {item.pet.name}
                    </h3>
                    <span className="rounded-full bg-mint px-3 py-1 text-[0.8rem] font-bold text-pine">
                      {item.pet.type}
                    </span>
                  </div>

                  <div className="mt-[6px] mb-[14px] flex flex-wrap gap-[14px] text-[0.9rem] text-mm-muted">
                    <span>
                      <strong>Age:</strong> {item.pet.age}
                    </span>
                    <span>
                      <strong>Area:</strong> {item.pet.area}
                    </span>
                  </div>

                  <div className="mt-auto rounded-[16px] bg-[#fff6df] px-[14px] py-3 text-[0.92rem] leading-[1.55]">
                    {item.reason}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

/* === OLD CODE (normal CSS version) ===
import React, { useState } from 'react';
import axios from 'axios';
import { useAuthContext } from '../../hooks/UseAuthContext';
import './PetMatchmaker.css';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export default function PetMatchmaker() {
    const { user } = useAuthContext();

    const [form, setForm] = useState({
        livingSpace: 'Apartment',
        dailyTime: '1-2 hours',
        hasKidsOrPets: 'No',
        experience: 'First-time owner',
        preferredType: 'Any',
    });

    const [matches, setMatches] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleChange = (e) => {
        setForm((prev) => ({
        ...prev,
        [e.target.name]: e.target.value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setMatches([]);

        try {
        const token = user?.token;

        if (!token) {
            setError('Please log in again to use the AI Matchmaker.');
            return;
        }

        const res = await axios.post(`${API_URL}/ai/match`, form, {
            headers: {
            Authorization: `Bearer ${token}`,
            },
        });

        setMatches(res.data.matches || []);
        if (res.data.matches?.length === 0 && res.data.message) {
            setError(res.data.message);
        }
        } catch (err) {
        setError(
            err.response?.data?.error ||
            'Could not fetch AI matches. Make sure you are logged in and the server is running.'
        );
        } finally {
        setLoading(false);
        }
    };

    const getScoreClass = (score) => {
        if (score >= 80) return 'mm-score-badge mm-score-high';
        if (score >= 60) return 'mm-score-badge mm-score-mid';
        return 'mm-score-badge mm-score-low';
    };

    return (
        <div className="mm-container">
        <div className="mm-header">
            <span className="mm-badge">AI-Powered Matching</span>
            <h1>Find Your Perfect Pet Match</h1>
            <p>
            Tell us about your home and daily routine, and our AI will recommend the best approved
            pets currently available on PetFinds.
            </p>
        </div>

        <form className="mm-card" onSubmit={handleSubmit}>
            <div className="mm-form-grid">
            <div className="mm-field">
                <label htmlFor="livingSpace">Living Space</label>
                <select
                id="livingSpace"
                name="livingSpace"
                value={form.livingSpace}
                onChange={handleChange}
                >
                <option value="Apartment">Apartment</option>
                <option value="House with small yard">House with small yard</option>
                <option value="Large house with big yard">Large house with big yard</option>
                </select>
            </div>

            <div className="mm-field">
                <label htmlFor="dailyTime">Daily Free Time</label>
                <select
                id="dailyTime"
                name="dailyTime"
                value={form.dailyTime}
                onChange={handleChange}
                >
                <option value="Less than 1 hour">Less than 1 hour</option>
                <option value="1-2 hours">1-2 hours</option>
                <option value="3+ hours">3+ hours</option>
                </select>
            </div>

            <div className="mm-field">
                <label htmlFor="hasKidsOrPets">Kids or Other Pets</label>
                <select
                id="hasKidsOrPets"
                name="hasKidsOrPets"
                value={form.hasKidsOrPets}
                onChange={handleChange}
                >
                <option value="No">No</option>
                <option value="Young kids">Young kids</option>
                <option value="Other pets">Other pets</option>
                <option value="Both kids and pets">Both kids and pets</option>
                </select>
            </div>

            <div className="mm-field">
                <label htmlFor="experience">Experience Level</label>
                <select
                id="experience"
                name="experience"
                value={form.experience}
                onChange={handleChange}
                >
                <option value="First-time owner">First-time owner</option>
                <option value="Some experience">Some experience</option>
                <option value="Experienced owner">Experienced owner</option>
                </select>
            </div>

            <div className="mm-field">
                <label htmlFor="preferredType">Preferred Pet Type</label>
                <select
                id="preferredType"
                name="preferredType"
                value={form.preferredType}
                onChange={handleChange}
                >
                <option value="Any">Any</option>
                <option value="Dog">Dog</option>
                <option value="Cat">Cat</option>
                <option value="Rabbit">Rabbit</option>
                <option value="Bird">Bird</option>
                <option value="Fish">Fish</option>
                </select>
            </div>
            </div>

            <button className="mm-btn" type="submit" disabled={loading}>
            {loading ? (
                <>
                <span className="mm-spinner" />
                Finding your best matches...
                </>
            ) : (
                'Find My Match'
            )}
            </button>
        </form>

        {error && <div className="mm-alert">{error}</div>}

        {matches.length > 0 && (
            <section>
            <h2 className="mm-results-title">Top Matches for You</h2>
            <div className="mm-results-grid">
                {matches.map((item) => (
                <div key={item.petId} className="mm-pet-card">
                    <div className="mm-pet-image-wrap">
                    <img
                        className="mm-pet-image"
                        src={`${API_URL}/images/${item.pet.filename}`}
                        alt={item.pet.name}
                    />
                    <span className={getScoreClass(item.score)}>{item.score}% Match</span>
                    </div>

                    <div className="mm-pet-body">
                    <div className="mm-pet-header">
                        <h3 className="mm-pet-name">{item.pet.name}</h3>
                        <span className="mm-type-tag">{item.pet.type}</span>
                    </div>

                    <div className="mm-meta-row">
                        <span>
                        <strong>Age:</strong> {item.pet.age}
                        </span>
                        <span>
                        <strong>Area:</strong> {item.pet.area}
                        </span>
                    </div>

                    <div className="mm-reason-box">{item.reason}</div>
                    </div>
                </div>
                ))}
            </div>
            </section>
        )}
        </div>
    );
}
=== END OLD CODE === */
