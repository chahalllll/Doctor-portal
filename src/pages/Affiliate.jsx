// File: src/pages/Affiliate.jsx

import React from 'react';

export default function Affiliate() {
  const referrals = [
    { id: 1, name: 'Dr. Aisha Khan', status: 'Joined', reward: '₹500' },
    { id: 2, name: 'Dr. Rahul Mehta', status: 'Pending', reward: '₹0' },
    { id: 3, name: 'Dr. Sneha Roy', status: 'Joined', reward: '₹500' },
  ];

  return (
    <div className="max-w-2xl space-y-6">
      <h1 className="text-2xl font-semibold">Affiliate Program</h1>

      <div className="bg-white rounded shadow p-4">
        <p className="mb-4">
          Invite your fellow doctors to join the platform and earn rewards when they sign up using your referral code.
        </p>
        <div className="mb-4">
          <span className="font-medium">Your Referral Code:</span>
          <div className="text-xl font-mono bg-gray-100 rounded px-4 py-2 mt-1 inline-block">
            DOC12345
          </div>
        </div>

        <h2 className="text-lg font-semibold mt-6 mb-2">Referral Status</h2>
        <ul className="divide-y">
          {referrals.map((ref) => (
            <li key={ref.id} className="py-2 flex justify-between items-center">
              <div>
                <div className="font-medium">{ref.name}</div>
                <div className="text-sm text-gray-500">{ref.status}</div>
              </div>
              <div className="text-green-600 font-semibold">{ref.reward}</div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
