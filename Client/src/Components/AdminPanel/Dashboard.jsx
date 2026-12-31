import React, { useState, useEffect } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

// Cohesive chart slice palette complementing the PetFinds teal/amber dashboard theme
const COLORS = ['#14544c', '#fea034', '#2a9d8f', '#d9512c', '#457b9d', '#e9c46a'];

// Reusable compact metric card shown at the top of the dashboard
const StatCard = ({ icon, label, value, accentClass }) => (
  <div className="flex items-center gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm">
    <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-xl ${accentClass}`}>
      <i className={`fa ${icon}`}></i>
    </span>
    <div>
      <p className="m-0 text-xs font-bold tracking-wide text-slate-500 uppercase">{label}</p>
      <p className="font-bricolage m-0 text-3xl font-bold text-slate-900">{value}</p>
    </div>
  </div>
);

// Admin analytics dashboard displaying registered user count and pet type breakdown pie chart
const Dashboard = () => {
  const [userData, setUserData] = useState({});
  const [petData, setPetData] = useState([]);
  const [totalPets, setTotalPets] = useState(0);

  // Fetches user registration count and pet type aggregation from the backend once on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userResponse = await fetch(`${import.meta.env.VITE_API_URL}/Dashboard/user-registrations`);
        const userData = await userResponse.json();
        setUserData(userData);

        const petResponse = await fetch(`${import.meta.env.VITE_API_URL}/Dashboard/pet-types`);
        const petData = await petResponse.json();
        const petDataMapped = Array.isArray(petData)
          ? petData.map((item) => ({ name: item._id, value: item.count }))
          : [];

        setTotalPets(petDataMapped.reduce((acc, item) => acc + item.value, 0));
        setPetData(petDataMapped);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="space-y-6">
      {/* Top KPI summary row */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <StatCard
          icon="fa-users"
          label="Registered Users"
          value={userData.count || 0}
          accentClass="bg-mint text-teal-brand"
        />
        <StatCard
          icon="fa-paw"
          label="Total Pets"
          value={totalPets}
          accentClass="bg-[#fff4e5] text-hover-orange"
        />
        <StatCard
          icon="fa-tags"
          label="Pet Categories"
          value={petData.length}
          accentClass="bg-slate-100 text-pine"
        />
      </div>

      {/* Pet distribution chart and breakdown legend */}
      <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm">
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-bricolage m-0 text-xl font-bold text-teal-brand">
              Distribution of Pet Types
            </h2>
            <p className="mt-0.5 mb-0 text-sm text-slate-500">
              Total Pets: <span className="font-bold text-slate-800">{totalPets}</span>
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-5">
          <div className="h-[340px] w-full lg:col-span-3">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={petData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={130}
                  paddingAngle={3}
                  dataKey="value"
                  label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                >
                  {petData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value, name) => [value, name]}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="space-y-2.5 lg:col-span-2">
            {petData.length > 0 ? (
              petData.map((entry, index) => {
                const percent = totalPets ? ((entry.value / totalPets) * 100).toFixed(0) : 0;
                return (
                  <div
                    key={entry.name || index}
                    className="flex items-center justify-between rounded-xl border border-slate-100 bg-slate-50/80 px-3.5 py-2.5 text-sm"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-3 w-3 shrink-0 rounded-full"
                        style={{ backgroundColor: COLORS[index % COLORS.length] }}
                      />
                      <span className="font-semibold text-slate-800">{entry.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">{entry.value}</span>
                      <span className="rounded-full bg-white px-2 py-0.5 text-xs font-semibold text-slate-500">
                        {percent}%
                      </span>
                    </div>
                  </div>
                );
              })
            ) : (
              <p className="m-0 rounded-xl bg-slate-50 p-4 text-center text-sm text-slate-500">
                No pet data available yet.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
