import React from 'react';
import { ShieldCheck, AlertTriangle, Clock, Wrench, CheckCircle2 } from 'lucide-react';
import classNames from 'classnames';

type KPIProps = {
  kpi: {
    verified: number;
    critical: number;
    unassigned: number;
    inRepair: number;
    fixed: number;
  };
};

const cardData = [
  { label: 'Verified Potholes', valueKey: 'verified', icon: ShieldCheck, color: 'text-white' },
  { label: 'Critical Hazards', valueKey: 'critical', icon: AlertTriangle, color: 'text-critical' },
  { label: 'Unassigned', valueKey: 'unassigned', icon: Clock, color: 'text-amber-500' },
  { label: 'In Repair Work', valueKey: 'inRepair', icon: Wrench, color: 'text-cyan-500' },
  { label: 'Fixed & Repaired', valueKey: 'fixed', icon: CheckCircle2, color: 'text-green-500' },
];

const KPIcards: React.FC<KPIProps> = ({ kpi }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
      {cardData.map((card) => {
        const Icon = card.icon as any;
        const value = (kpi as any)[card.valueKey];
        return (
          <div
            key={card.label}
            className="flex items-center rounded-lg bg-dark-card p-4 shadow"
          >
            <div className={classNames('p-2 rounded-full bg-dark-bg mr-3', card.color)}>
              <Icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-gray-300">{card.label}</p>
              <p className="text-xl font-bold text-white">{value}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default KPIcards;
