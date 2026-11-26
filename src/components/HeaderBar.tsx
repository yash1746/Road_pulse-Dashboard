import React from 'react';
import { ShieldCheck, AlertTriangle, Clock, Wrench, CheckCircle2, LogOut, RefreshCw, MapPin, Building2 } from 'lucide-react';

type Props = {
  onRefresh: () => void;
  onLogout: () => void;
};

const HeaderBar: React.FC<Props> = ({ onRefresh, onLogout }) => {
  return (
    <header className="flex items-center justify-between bg-dark-card px-4 py-2 shadow-md">
      <div className="flex items-center space-x-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-emerald-600">
          <Building2 className="text-white" size={20} />
        </div>
        <div>
          <h1 className="text-lg font-semibold text-white">
            MUNICIPAL ROAD & HIGHWAY AUTHORITY{' '}
            <span className="ml-2 rounded-full bg-emerald-600 px-2 py-0.5 text-xs font-medium text-white">
              GOVT PORTAL
            </span>
          </h1>
          <p className="text-sm text-gray-300">
            Pothole Remediation & Contractor Dispatch Command System
          </p>
        </div>
      </div>
      <div className="flex items-center space-x-4">
        <div className="text-right">
          <p className="text-sm font-medium text-white">authority@pwd.delhi.gov.in</p>
          <p className="text-xs text-gray-400">Public Works Department (PWD)</p>
        </div>
        <button
          className="rounded-full bg-dark-bg p-2 hover:bg-gray-700 focus:outline-none"
          onClick={onRefresh}
          title="Refresh data"
        >
          <RefreshCw className="text-gray-400" size={20} />
        </button>
        <button
          className="rounded-full bg-dark-bg p-2 hover:bg-gray-700 focus:outline-none"
          onClick={onLogout}
          title="Logout"
        >
          <LogOut className="text-gray-400" size={20} />
        </button>
      </div>
    </header>
  );
};

export default HeaderBar;
