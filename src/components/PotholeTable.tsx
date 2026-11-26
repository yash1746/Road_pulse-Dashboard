import React from 'react';
import { Square } from 'lucide-react';
import classNames from 'classnames';
import type { Hazard, Contractor } from '../data';

type Props = {
  hazards: Hazard[];
  contractors: Contractor[];
  updateHazard: (id: string, updates: Partial<Hazard>) => void;
  onSelectHazard: (id: string) => void;
  selectedIds: string[];
  toggleSelect: (id: string) => void;
  selectAllVisible: () => void;
};
const severityColors: Record<Hazard['severity'], string> = {
  Critical: 'bg-critical text-white',
  High: 'bg-high text-white',
  Medium: 'bg-medium text-white',
  Low: 'bg-low text-white',
};

const PotholeTable: React.FC<Props> = ({
  hazards,
  contractors,
  updateHazard,
  onSelectHazard,
  selectedIds,
  toggleSelect,
  selectAllVisible,
}) => {
  if (hazards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-8 text-gray-400">
        <Square className="text-6xl" />
        <p className="mt-4 text-lg">No verified potholes match the current filter.</p>
      </div>
    );
  }

  const allVisibleSelected = hazards.every((h) => selectedIds.includes(h.id));

  return (
    <div className="overflow-x-auto rounded-lg shadow-md bg-dark-card">
      <table className="min-w-full table-auto text-sm text-gray-200">
        <thead className="bg-dark-bg">
          <tr>
            <th className="p-2">
              <input
                type="checkbox"
                className="form-checkbox rounded"
                checked={allVisibleSelected}
                onChange={selectAllVisible}
                title="Select/Deselect all visible rows"
              />
            </th>
            <th className="p-2 text-left">Hazard ID &amp; Location</th>
            <th className="p-2 text-left">Severity</th>
            <th className="p-2 text-left">Consensus</th>
            <th className="p-2 text-left">Status</th>
            <th className="p-2 text-left">Contractor</th>
            <th className="p-2 text-left">Priority</th>
            <th className="p-2 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {hazards.map((h) => (
            <tr key={h.id} className="border-b border-dark-bg hover:bg-dark-bg/50">
              <td className="p-2 text-center">
                <input
                  type="checkbox"
                  className="form-checkbox rounded"
                  checked={selectedIds.includes(h.id)}
                  onChange={() => toggleSelect(h.id)}
                  title="Select row"
                />
              </td>
              <td className="p-2">
                <p className="font-medium">{h.id}</p>
                <p className="text-xs text-gray-400">{h.location}</p>
                <p className="mt-1 text-xs text-gray-500">
                  [{h.coordinates[0].toFixed(4)}, {h.coordinates[1].toFixed(4)}]
                </p>
              </td>
              <td className="p-2">
                <span className={classNames('px-2 py-0.5 rounded text-xs', severityColors[h.severity])}>
                  {h.severity}
                </span>
              </td>
              <td className="p-2">
                <span className="text-xs">
                  {h.consensus.passes} Passes • {h.consensus.confidence}%
                </span>
              </td>
              <td className="p-2">
                <select
                  className="rounded bg-dark-bg px-2 py-1 text-xs text-white focus:outline-none"
                  value={h.status}
                  onChange={(e) => updateHazard(h.id, { status: e.target.value as Hazard['status'] })}
                >
                  <option>Unassigned</option>
                  <option>In Repair</option>
                  <option>Fixed</option>
                </select>
              </td>
              <td className="p-2">
                <select
                  className="rounded bg-dark-bg px-2 py-1 text-xs text-white focus:outline-none"
                  value={h.contractor ?? ''}
                  onChange={(e) => {
                    const val = e.target.value || null;
                    updateHazard(h.id, { contractor: val, status: val ? 'In Repair' : h.status });
                  }}
                >
                  <option value="">-- Unassigned --</option>
                  {contractors.map((c) => (
                    <option key={c.name} value={c.name}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </td>
              <td className="p-2">
                <span className="rounded bg-emerald-600 px-2 py-0.5 text-xs text-white">{h.priority}</span>
              </td>
              <td className="p-2 space-x-2">
                <button
                  className="rounded bg-emerald-600 px-2 py-0.5 text-xs text-white hover:bg-emerald-500"
                  onClick={() => onSelectHazard(h.id)}
                >
                  View on Map
                </button>
                <button className="rounded bg-emerald-600 px-2 py-0.5 text-xs text-white hover:bg-emerald-500">
                  Quick Fix
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default PotholeTable;