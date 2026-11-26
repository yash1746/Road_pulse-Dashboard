// src/components/ContractorsGrid.tsx
import React from 'react';
import type { Contractor } from '../data';

type Props = {
  contractors: Contractor[];
};

const ContractorsGrid: React.FC<Props> = ({ contractors }) => {
  if (contractors.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-400">
        <p className="text-lg">No contractors available.</p>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {contractors.map((c) => (
        <div key={c.name} className="rounded-lg bg-dark-card p-4 shadow">
          <h3 className="text-lg font-medium text-white">{c.name}</h3>
          <p className="text-sm text-gray-300">{c.region}</p>
          <p className="mt-2 text-xs text-gray-400">Hotline: {c.hotline}</p>
          <p className="mt-1 text-xs font-semibold">
            Status:{' '}
            <span
              className={c.status === 'Available' ? 'text-green-400' : 'text-amber-400'}
            >
              {c.status}
            </span>
          </p>
          <p className="mt-1 text-xs">Active Jobs: {c.activeJobs}</p>
          <div className="mt-2">
            <p className="text-xs font-medium text-gray-200">Assigned Hazards:</p>
            {c.assignedHazards.length > 0 ? (
              <ul className="list-disc list-inside text-xs text-gray-300">
                {c.assignedHazards.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-400">None</p>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ContractorsGrid;
