import React from 'react';
import { Download, RefreshCw, Trash2, CheckSquare } from 'lucide-react';

type Props = {
  searchQuery: string;
  setSearchQuery: (v: string) => void;
  statusFilter: string;
  setStatusFilter: (v: string) => void;
  severityFilter: string;
  setSeverityFilter: (v: string) => void;
  exportCSV: () => void;
  refreshData: () => void;
  selectedCount: number;
  deleteSelected: () => void;
  deleteAll: () => void;
  selectAllVisible: () => void;
};

const SearchToolbar: React.FC<Props> = ({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  severityFilter,
  setSeverityFilter,
  exportCSV,
  refreshData,
  selectedCount,
  deleteSelected,
  deleteAll,
  selectAllVisible,
}) => {
  return (
    <div className="flex flex-wrap items-center gap-4 bg-dark-card p-3 rounded-lg">
      <button
        className="flex items-center rounded bg-emerald-600 px-3 py-1 text-sm font-medium text-white hover:bg-emerald-500"
        onClick={selectAllVisible}
        title="Select all visible rows"
      >
        <CheckSquare size={16} className="mr-1" />
        Select All
      </button>
      {selectedCount > 0 && (
        <button
          className="flex items-center rounded bg-red-600 px-3 py-1 text-sm font-medium text-white hover:bg-red-500"
          onClick={deleteSelected}
          title="Delete selected rows"
        >
          <Trash2 size={16} className="mr-1" />
          Delete ({selectedCount})
        </button>
      )}
      <button
        className="flex items-center rounded bg-red-800 px-3 py-1 text-sm font-medium text-white hover:bg-red-700"
        onClick={() => {
          if (window.confirm('Delete all reports? This cannot be undone.')) {
            deleteAll();
          }
        }}
        title="Delete all rows"
      >
        <Trash2 size={16} className="mr-1" />
        Delete All
      </button>

      <div className="flex-1 min-w-[200px]">
        <input
          type="text"
          placeholder="Search by location, pothole ID, or contractor..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          className="w-full rounded border border-gray-600 bg-dark-bg px-3 py-2 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-emerald-500"
        />
      </div>

      <select
        className="rounded border border-gray-600 bg-dark-bg px-2 py-1 text-sm text-white focus:outline-none"
        value={statusFilter}
        onChange={(e) => setStatusFilter(e.target.value)}
      >
        <option>All</option>
        <option>Unassigned</option>
        <option>In Repair</option>
        <option>Fixed</option>
      </select>

      <select
        className="rounded border border-gray-600 bg-dark-bg px-2 py-1 text-sm text-white focus:outline-none"
        value={severityFilter}
        onChange={(e) => setSeverityFilter(e.target.value)}
      >
        <option>All</option>
        <option>Critical</option>
        <option>High</option>
        <option>Medium</option>
        <option>Low</option>
      </select>

      <button
        className="flex items-center rounded bg-emerald-600 px-3 py-1 text-sm font-medium text-white hover:bg-emerald-500"
        onClick={exportCSV}
      >
        <Download size={16} className="mr-1" /> Export CSV
      </button>

      <button
        className="flex items-center rounded bg-dark-bg px-2 py-1 text-sm text-white hover:bg-gray-700"
        onClick={refreshData}
        title="Refresh data"
      >
        <RefreshCw size={16} className="mr-1" /> Refresh
      </button>
    </div>
  );
};

export default SearchToolbar;
